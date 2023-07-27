# 1. Create a sql server container 
# Pull mysql:latest image
# name: adrc-sql
# env var: MYSQL_ROOT_PASSWORD=adrc-pw (set root password) 
# daemon: runs in bg
docker run --name adrc-sql -e MYSQL_ROOT_PASSWORD=adrc-pw -p 3306:3306 -d mysql:latest

# 2. Create a docker network 
docker network create adrc-net

# 3. Connect existing adrc-sql container to the adrc-net network
docker network connect adrc-net adrc-sql

# 4. Create tmp container for connecting to adrc-sql
# rm: remove container after exit
# it: interactive session
# network: connect to adrc-net
# image: use mysql:latest (alr pulled)
# cmd: mysql -h[sql server hostname: adrc-sql] -u[user to log in as: root] -p[password for user: adrc-pw]
docker run --rm -it --network adrc-net mysql:latest mysql -hadrc-sql -uroot -padrc-pw