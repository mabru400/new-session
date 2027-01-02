# usage: shoot2.sh <folder> <zoom or -> <times...> ; five at a time, small check frames
H="npx --yes hyperframes@0.8.225"; O=cache/$1; Z="$2"; shift 2; mkdir -p "$O"
i=0; for t in "$@"; do ( if [ "$Z" = "-" ]; then $H snapshot --at $t --no-end -o $O/$t > $O/$t.log 2>&1; else $H snapshot --at $t --no-end --zoom '0,0,1080,1920' --zoom-scale $Z -o $O/$t > $O/$t.log 2>&1; fi ) & i=$((i+1)); [ $((i%5)) = 0 ] && wait; done; wait; ls -R $O | grep png | head -60
