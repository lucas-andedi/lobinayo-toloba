#!/bin/bash
# usage: dic.sh word... ; prints the main entry of dic.lingala.be/fr/<word>
for w in "$@"; do
  echo "=== $w"
  curl -s -m 20 "https://dic.lingala.be/fr/$w" | sed 's/<[^>]*>/ /g' | tr -s ' \t' | grep -v '^\s*$' | awk '/garder la phrase/{f=1;next} /e-mail/{f=0} f' | grep -v 'freetext' | sed 's/autres mots avec le tag.*//' | tr '\n' ' ' | sed -e "s/construction rhead -c 700#233;gulihead -c 700#232;re//g" -e "s/forme d.un verbe//" | head -c 420
  echo
done
