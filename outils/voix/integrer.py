#!/usr/bin/env python3
"""Integrer les enregistrements des locuteurs dans Toloba.

Usage :
    python3 outils/voix/integrer.py --langue lingala --dossier ~/Desktop/Toloba-voix/lingala/recus
                                    [--envoyer]

CE QUE FAIT LE SCRIPT

    1. Il retrouve chaque fichier par son IDENTIFIANT (les 10 signes de la liste
       a-enregistrer.csv) : « f47e7312e5.wav », « lingala-f47e7312e5.m4a » ou
       « 012 f47e7312e5 mbote.mp3 » marchent tous. L'index id -> texte est le
       fichier ids.json ecrit par exporter-textes.mjs.
    2. Il nettoie le son avec ffmpeg : silence coupe au debut et a la fin, volume
       egalise (-16 LUFS, comme les podcasts), mono, mp3 a 64 kb/s (une phrase
       pese ~15 Ko : leger pour les forfaits de Kinshasa).
    3. Il signale ce qui cloche : trop court, trop long, sature, identifiant
       inconnu, doublon.
    4. Avec --envoyer : il depose les mp3 sur l'espace DigitalOcean, sous
       lobinayo/langues/<langue>/<id>.mp3, et met a jour
       src/lib/langues/<langue>/audios.json ({ texte: chemin }). Le site
       allume alors les boutons « ecouter » de ces textes au prochain
       deploiement (git push).

    Sans --envoyer, rien ne quitte le poste : les mp3 prets sont dans
    <dossier>/../pret/, a ecouter avant d'envoyer.

Les cles de l'espace sont celles des videos de Learning
(lobinayo-learning/video/.env, lues par video/outils/spaces.py).
"""

import argparse, importlib.util, json, re, subprocess, sys
from pathlib import Path

RACINE = Path(__file__).resolve().parents[2]
SPACES = Path('/Users/mac/projet/lobinayo-learning/video/outils/spaces.py')
EXTENSIONS = {'.wav', '.m4a', '.mp3', '.ogg', '.opus', '.webm', '.aac', '.flac', '.3gp', '.amr'}
FILTRE = ('silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.1,'
          'areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.15,areverse,'
          'loudnorm=I=-16:TP=-1.5:LRA=11')


def duree(f):
    r = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(f)],
                       capture_output=True, text=True)
    try:
        return float(r.stdout.strip())
    except ValueError:
        return 0.0


def crete(f):
    """Le pic du fichier d'origine en dBFS (0 = sature)."""
    r = subprocess.run(['ffmpeg', '-v', 'info', '-i', str(f), '-af', 'volumedetect', '-f', 'null', '-'],
                       capture_output=True, text=True)
    m = re.search(r'max_volume: (-?[\d.]+) dB', r.stderr)
    return float(m.group(1)) if m else None


def principal():
    ap = argparse.ArgumentParser()
    ap.add_argument('--langue', required=True, choices=['lingala', 'kiswahili', 'kikongo', 'tshiluba'])
    ap.add_argument('--dossier', required=True, type=Path)
    ap.add_argument('--index', type=Path, help='ids.json (defaut : <dossier>/../ids.json)')
    ap.add_argument('--envoyer', action='store_true')
    a = ap.parse_args()

    dossier = a.dossier.expanduser()
    index = (a.index or dossier.parent / 'ids.json').expanduser()
    if not index.exists():
        sys.exit(f'Index introuvable : {index} (lancer d\'abord outils/voix/exporter-textes.mjs)')
    ids = json.loads(index.read_text(encoding='utf-8'))
    pret = dossier.parent / 'pret'
    pret.mkdir(exist_ok=True)

    trouves, inconnus, alertes = {}, [], []
    for f in sorted(dossier.iterdir()):
        if f.suffix.lower() not in EXTENSIONS:
            continue
        cand = [m for m in re.findall(r'[0-9a-f]{10}', f.stem.lower()) if m in ids]
        if not cand:
            inconnus.append(f.name)
            continue
        i = cand[0]
        if i in trouves:
            alertes.append(f'doublon pour {i} : {trouves[i].name} et {f.name} (le second est garde)')
        trouves[i] = f

    print(f'{len(trouves)} enregistrements reconnus sur {len(ids)} attendus, {len(inconnus)} fichiers sans identifiant connu')
    faits = []
    for i, f in trouves.items():
        sortie = pret / f'{i}.mp3'
        c = crete(f)
        if c is not None and c > -0.3:
            alertes.append(f'{f.name} : son sature (pic {c} dB), a refaire plus loin du micro')
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(f), '-af', FILTRE, '-ac', '1', '-ar', '44100',
                        '-c:a', 'libmp3lame', '-b:a', '64k', str(sortie)], check=True)
        d = duree(sortie)
        if d < 0.35:
            alertes.append(f'{f.name} : presque vide apres nettoyage ({d:.2f} s)')
            continue
        if d > 20:
            alertes.append(f'{f.name} : tres long ({d:.0f} s), un seul texte par fichier ?')
        faits.append(i)

    for m in alertes:
        print('  attention :', m)
    for n in inconnus[:20]:
        print('  inconnu :', n)
    print(f'{len(faits)} fichiers prets dans {pret}')

    if not a.envoyer:
        print('Rien n\'a ete envoye (ajouter --envoyer apres avoir ecoute quelques fichiers).')
        return

    spec = importlib.util.spec_from_file_location('spaces', SPACES)
    spaces = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(spaces)
    s3, bucket, _ = spaces.client()
    manifeste_f = RACINE / 'src' / 'lib' / 'langues' / a.langue / 'audios.json'
    manifeste = json.loads(manifeste_f.read_text(encoding='utf-8')) if manifeste_f.exists() else {}
    for i in faits:
        cle = f'langues/{a.langue}/{i}.mp3'
        spaces.envoyer_fichier(s3, bucket, pret / f'{i}.mp3', spaces.PREFIXE + cle, True, False)
        manifeste[ids[i]] = cle
    manifeste_f.write_text(json.dumps(manifeste, ensure_ascii=False, indent=1, sort_keys=True) + '\n', encoding='utf-8')
    print(f'{len(faits)} envoyes ; manifeste : {manifeste_f} ({len(manifeste)} textes avec voix). Reste a pousser le site (git push).')


if __name__ == '__main__':
    principal()
