#!/bin/bash
arg=("$@")

if [ $# -eq 0 ]; then
	echo "No arguments supplied"
	exit 1
fi

for name in "${arg[@]}"; do
	mkdir "ex${name}"
done

