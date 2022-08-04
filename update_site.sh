
docker buildx build --platform linux/armhf --tag windingtherope/windingtheropes.tech .
docker push windingtherope/windingtheropes.tech
ssh li@173.238.67.64 docker login; cd /home/li/windingtheropes.tech/root; docker compose down; docker compose pull; docker compose up --force-recreate --build -d
