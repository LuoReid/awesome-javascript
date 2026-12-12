docker build . -t sportsstore -f Dockerfile

docker run -p 80:80 -p 443:443 sportsstore