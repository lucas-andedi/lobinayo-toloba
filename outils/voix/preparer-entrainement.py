#!/usr/bin/env python3
"""Preparer un jeu d'entrainement de synthese vocale a partir des exports Toloba.

Usage :
    python3 outils/voix/preparer-entrainement.py EXPORT.zip [EXPORT2.zip | dossier ...]
            --sortie ~/toloba-entrainement
            [--sr 22050] [--min 0.6] [--max 15] [--val 0.05] [--graine 7]
            [--langue lingala] [--voix jeune-f] [--locuteur L003] [--tous] [--forcer]

D'OU VIENNENT LES EXPORTS

    Administration de Toloba > Voix et dataset > Exporter. Chaque ZIP contient :
        <nom>/LISEZ-MOI.md
        <nom>/enregistrements.jsonl     une ligne par enregistrement
        <nom>/locuteurs.csv
        <nom>/<langue>/<voix>/metadata.csv
        <nom>/<langue>/<voix>/audio/L003-<texteId>.webm   (son d'origine)
    Voix : jeune-f, jeune-m, aine-f, aine-m (et a-preciser).

CE QUE FAIT LE SCRIPT

    1. Il lit un ou plusieurs exports (ZIP ou dossiers deja decompresses) et les
       FUSIONNE : un meme locuteur et un meme texte (texteId) ne comptent qu'une
       fois, la version la plus recente (validee le plus tard) l'emporte. On
       peut donc exporter « depuis le … » chaque semaine et tout redonner ici.
    2. Une voix de synthese s'entraine sur UN locuteur. Pour chaque langue et
       chaque voix, il garde le locuteur qui a le plus de minutes (ou celui de
       --locuteur).
    3. Il convertit chaque son avec ffmpeg : WAV mono 16 bits a --sr Hz,
       silence coupe au debut et a la fin, volume egalise (loudnorm, -20 LUFS).
       Il rejette, avec la raison : les sons satures (pic a 0 dBFS), trop
       courts (< --min s) ou trop longs (> --max s) apres decoupe, illisibles.
    4. Il ecrit, par voix, <sortie>/<langue>-<voix>/ :
           wavs/<id>.wav
           metadata.csv          format LJSpeech : id|texte|texte
           train.txt, val.txt    wavs/<id>.wav|texte (Coqui TTS, VITS, Piper),
                                 tirage stable (meme graine, memes listes)
           stats.json            minutes, clips, rejets et leurs raisons
           README.md             comment lancer un entrainement
    Une conversion deja faite pour le meme son d'origine n'est pas refaite
    (--forcer pour tout refaire) ; un son retire de la selection est efface
    du dossier wavs/.

Par defaut seuls les enregistrements VALIDES sont pris (--tous ajoute ceux
qui attendent la relecture, pour un essai).

Dependances : Python 3.9+, ffmpeg et ffprobe dans le PATH.
"""

import argparse
import hashlib
import json
import re
import shutil
import subprocess
import sys
import tempfile
import zipfile
from pathlib import Path

FILTRE = ('silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.08,'
          'areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.12,areverse,'
          'loudnorm=I=-20:TP=-2:LRA=11')


def verifier_outils():
    for outil in ('ffmpeg', 'ffprobe'):
        if not shutil.which(outil):
            sys.exit(f'{outil} introuvable : installe ffmpeg (brew install ffmpeg).')


def ouvrir_exports(chemins, temporaire):
    """Les racines des exports : dossiers qui contiennent enregistrements.jsonl."""
    racines = []
    for c in chemins:
        p = Path(c).expanduser()
        if p.is_file() and p.suffix.lower() == '.zip':
            cible = Path(tempfile.mkdtemp(prefix='export-', dir=temporaire))
            with zipfile.ZipFile(p) as z:
                z.extractall(cible)  # zipfile ecarte les chemins absolus et « .. »
            p = cible
        if not p.is_dir():
            sys.exit(f'Introuvable : {c}')
        trouves = [f.parent for f in p.rglob('enregistrements.jsonl')]
        if not trouves:
            sys.exit(f'{c} : pas un export Toloba (enregistrements.jsonl absent).')
        racines.extend(trouves)
    return racines


def lire_enregistrements(racines, tous):
    """Fusionne les exports : (locuteur, texteId) -> la ligne la plus recente."""
    retenus = {}
    for r in racines:
        for ligne in (r / 'enregistrements.jsonl').read_text(encoding='utf-8').splitlines():
            if not ligne.strip():
                continue
            e = json.loads(ligne)
            if e.get('statut') != 'valide' and not (tous and e.get('statut') == 'nouveau'):
                continue
            e['_source'] = r / e['fichier']
            if not e['_source'].exists():
                continue
            e['_date'] = e.get('valideLe') or e.get('enregistreLe') or ''
            cle = (e['locuteur'], e['texteId'])
            if cle not in retenus or e['_date'] >= retenus[cle]['_date']:
                retenus[cle] = e
    return list(retenus.values())


def empreinte(f):
    h = hashlib.sha1()
    with open(f, 'rb') as x:
        for m in iter(lambda: x.read(1 << 20), b''):
            h.update(m)
    return h.hexdigest()[:16]


def pic_db(f):
    r = subprocess.run(['ffmpeg', '-v', 'info', '-nostdin', '-i', str(f), '-af', 'volumedetect', '-f', 'null', '-'],
                       capture_output=True, text=True)
    m = re.search(r'max_volume: (-?[\d.]+) dB', r.stderr)
    return float(m.group(1)) if m else None


def duree(f):
    r = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(f)],
                       capture_output=True, text=True)
    try:
        return float(r.stdout.strip())
    except ValueError:
        return 0.0


def convertir(source, cible, sr):
    r = subprocess.run(['ffmpeg', '-v', 'error', '-nostdin', '-y', '-i', str(source), '-af', FILTRE,
                        '-ar', str(sr), '-ac', '1', '-sample_fmt', 's16', str(cible)],
                       capture_output=True, text=True)
    return r.returncode == 0 and cible.exists()


def texte_propre(t):
    """Une ligne de metadonnees : sans barre verticale ni retour a la ligne."""
    return re.sub(r'\s+', ' ', str(t).replace('|', ' ')).strip()


README = """# {nom}

Voix « {voix} » en {langue}, locuteur {locuteur} (pseudonyme de l'export Toloba).
{clips} clips, {minutes} minutes, WAV mono 16 bits a {sr} Hz.
Prepare le {date} par outils/voix/preparer-entrainement.py.

## Les fichiers

- `wavs/` : les sons, coupes et egalises.
- `metadata.csv` : format LJSpeech (`id|texte|texte`).
- `train.txt`, `val.txt` : `wavs/<id>.wav|texte`, pour Coqui TTS (VITS) et Piper.
- `stats.json` : ce qui a ete garde et rejete, avec les raisons.

## Combien faut-il

- Moins d'une heure : un essai, la voix sera instable.
- 2 a 5 heures : une voix utilisable en partant d'un modele deja entraine (fine-tuning).
- 5 a 10 heures : une voix propre.

Le kiswahili et le lingala ont des tons : une voix bien entrainee les reproduit
seulement si les enregistrements sont justes. Les relecteurs y veillent.

## Entrainer avec Piper (le plus simple, tourne sur un ordinateur portable)

    pip install piper-train   # ou depuis github.com/rhasspy/piper, dossier src/python
    python -m piper_train.preprocess --language sw --input-dir . --output-dir ./piper \\
        --dataset-format ljspeech --single-speaker --sample-rate {sr}
    python -m piper_train --dataset-dir ./piper --accelerator gpu --devices 1 \\
        --batch-size 16 --validation-split 0.05 --max_epochs 3000 \\
        --resume_from_checkpoint <point-de-depart.ckpt> --checkpoint-epochs 50 --precision 32

Le point de depart : un modele Piper « medium » d'une langue proche par les sons
(swahili `sw_CD` pour le kiswahili ; pour le lingala, le tshiluba et le kikongo,
partir aussi du swahili ou d'un modele multilingue). `--language` regle la
phonetisation espeak-ng : `sw` pour le kiswahili ; pour les autres langues,
utiliser `sw` aussi (l'orthographe de ces langues est proche de la prononciation).
Sur processeur seul, compter plusieurs jours ; une carte graphique louee a l'heure
suffit (quelques heures).

## Entrainer avec Coqui TTS (VITS)

    pip install coqui-tts
    # config : dataset « ljspeech », path=., meta_file_train=metadata.csv,
    # characters = les lettres de la langue (avec ɛ, ɔ et les accents des tons),
    # use_phonemes=False, sample_rate={sr}
    python -m TTS.bin.train_tts --config_path config.json \\
        --restore_path <modele-vits-de-depart.pth>
"""


def principal():
    a = argparse.ArgumentParser(description=__doc__.split('\n')[0])
    a.add_argument('exports', nargs='+', help='ZIP ou dossiers exportes depuis l’administration')
    a.add_argument('--sortie', required=True)
    a.add_argument('--sr', type=int, default=22050)
    a.add_argument('--min', type=float, default=0.6, dest='minimum')
    a.add_argument('--max', type=float, default=15.0, dest='maximum')
    a.add_argument('--val', type=float, default=0.05)
    a.add_argument('--graine', type=int, default=7)
    a.add_argument('--langue')
    a.add_argument('--voix')
    a.add_argument('--locuteur', help='ex. L003 : ce locuteur au lieu de celui qui a le plus de minutes')
    a.add_argument('--tous', action='store_true', help='ajoute les enregistrements pas encore relus')
    a.add_argument('--forcer', action='store_true', help='refait toutes les conversions')
    args = a.parse_args()
    verifier_outils()

    sortie = Path(args.sortie).expanduser()
    sortie.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(prefix='toloba-') as temporaire:
        racines = ouvrir_exports(args.exports, temporaire)
        lignes = lire_enregistrements(racines, args.tous)
        if args.langue:
            lignes = [e for e in lignes if e['langue'] == args.langue]
        if args.voix:
            lignes = [e for e in lignes if e['voix'] == args.voix]
        if not lignes:
            sys.exit('Aucun enregistrement ne correspond.')

        groupes = {}
        for e in lignes:
            groupes.setdefault((e['langue'], e['voix']), []).append(e)

        bilan = []
        for (langue, voix), es in sorted(groupes.items()):
            minutes = {}
            for e in es:
                minutes[e['locuteur']] = minutes.get(e['locuteur'], 0) + (e.get('duree') or 0) / 60
            if args.locuteur:
                if args.locuteur not in minutes:
                    print(f'· {langue}/{voix} : pas de locuteur {args.locuteur}, ignore')
                    continue
                choisi = args.locuteur
            else:
                choisi = max(minutes, key=minutes.get)
            es = sorted((e for e in es if e['locuteur'] == choisi), key=lambda e: e['texteId'])
            nom = f'{langue}-{voix}'
            dossier = sortie / nom
            wavs = dossier / 'wavs'
            wavs.mkdir(parents=True, exist_ok=True)
            f_sources = dossier / '.sources.json'
            sources = json.loads(f_sources.read_text()) if f_sources.exists() and not args.forcer else {}

            gardes, rejets = [], []
            for e in es:
                ident = f"{e['locuteur']}-{e['texteId']}"
                cible = wavs / f'{ident}.wav'
                emp = empreinte(e['_source'])
                if not (cible.exists() and sources.get(ident) == emp):
                    pic = pic_db(e['_source'])
                    if pic is not None and pic >= -0.1:
                        rejets.append({'id': ident, 'raison': 'sature', 'texte': e['texte']})
                        cible.unlink(missing_ok=True)
                        sources.pop(ident, None)
                        continue
                    if not convertir(e['_source'], cible, args.sr):
                        rejets.append({'id': ident, 'raison': 'illisible', 'texte': e['texte']})
                        cible.unlink(missing_ok=True)
                        sources.pop(ident, None)
                        continue
                    sources[ident] = emp
                d = duree(cible)
                if d < args.minimum or d > args.maximum:
                    rejets.append({'id': ident, 'raison': f'duree {d:.2f} s', 'texte': e['texte']})
                    continue
                gardes.append((ident, texte_propre(e['texte']), d))

            # Ce qui n'est plus dans la selection quitte le dossier.
            voulus = {g[0] for g in gardes}
            for f in wavs.glob('*.wav'):
                if f.stem not in voulus and f.stem not in {r['id'] for r in rejets if r['raison'].startswith('duree')}:
                    f.unlink()
            sources = {k: v for k, v in sources.items() if (wavs / f'{k}.wav').exists()}
            f_sources.write_text(json.dumps(sources, indent=1))

            # Le tirage validation / entrainement ne depend que des identifiants et de la graine.
            ordre = sorted(gardes, key=lambda g: hashlib.sha1(f'{args.graine}:{g[0]}'.encode()).hexdigest())
            n_val = 0 if len(ordre) < 2 else max(1, round(len(ordre) * args.val))
            val = sorted(ordre[:n_val])
            train = sorted(ordre[n_val:])
            with open(dossier / 'metadata.csv', 'w', encoding='utf-8', newline='') as f:
                for ident, t, _ in gardes:
                    f.write(f'{ident}|{t}|{t}\n')
            (dossier / 'train.txt').write_text(''.join(f'wavs/{i}.wav|{t}\n' for i, t, _ in train), encoding='utf-8')
            (dossier / 'val.txt').write_text(''.join(f'wavs/{i}.wav|{t}\n' for i, t, _ in val), encoding='utf-8')
            total = sum(g[2] for g in gardes) / 60
            raisons = {}
            for r in rejets:
                k = 'duree' if r['raison'].startswith('duree') else r['raison']
                raisons[k] = raisons.get(k, 0) + 1
            stats = {
                'langue': langue, 'voix': voix, 'locuteur': choisi, 'sr': args.sr,
                'clips': len(gardes), 'minutes': round(total, 2), 'train': len(train), 'val': len(val),
                'rejets': len(rejets), 'raisons': raisons, 'detail_rejets': rejets,
                'autres_locuteurs': {k: round(v, 1) for k, v in minutes.items() if k != choisi},
            }
            (dossier / 'stats.json').write_text(json.dumps(stats, ensure_ascii=False, indent=1), encoding='utf-8')
            from datetime import date
            (dossier / 'README.md').write_text(README.format(nom=nom, voix=voix, langue=langue, locuteur=choisi, clips=len(gardes),
                                                             minutes=round(total, 1), sr=args.sr, date=date.today().isoformat()), encoding='utf-8')
            bilan.append(stats)
            autres = f" (autres locuteurs : {', '.join(f'{k} {v:.1f} min' for k, v in stats['autres_locuteurs'].items())})" if stats['autres_locuteurs'] else ''
            print(f'✔ {nom} : {choisi}, {len(gardes)} clips, {total:.1f} min, {len(train)} entrainement / {len(val)} validation, {len(rejets)} rejet(s) {raisons or ""}{autres}')

        (sortie / 'bilan.json').write_text(json.dumps([{k: v for k, v in b.items() if k != 'detail_rejets'} for b in bilan], ensure_ascii=False, indent=1), encoding='utf-8')
        print(f'Bilan : {sortie / "bilan.json"}')


if __name__ == '__main__':
    principal()
