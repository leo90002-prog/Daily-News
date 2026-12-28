for id in "$@"; do ffmpeg -y -loglevel error -framerate 1 -i v/${id}_%02d.jpg -vf "scale=300:-1,tile=6x2" -frames:v 1 v/m_$id.jpg; done
