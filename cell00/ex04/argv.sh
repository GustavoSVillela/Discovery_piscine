#!/bin/bash
file_name=("$@")
limite=3

if [ $# -eq 0 ]; then
        echo "No arguments suplied"
        exit 1
fi

for name in "${file_name[@]:0:$limite}"; do
        echo "$name"
done
