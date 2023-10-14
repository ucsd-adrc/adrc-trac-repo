# Connect to an interactive MySQL Shell session on the MySQL container
# 
# Docker command:
#   exec                    execute a command on a running container
# 
# Docker command args:
#   -(i)nteractive:         specify an executable to run (/bin/bash to interpret command)
#   -(t)ty:                 allocates a psuedo tty (terminal) for interacting w/ user input
# 
# Command:
#   mysql                   mysql shell for interacting w/ mysql server
# 
# Command args:
#   -hadrc-sql              (h)ostname: adrc-sql
#   -uadrc-user             (u)ser:     adrc-user
#   -padrc-pw               (p)assword: adrc-pw
#   adrc                    (database): adrc
docker exec -it adrc-sql mysql -hadrc-sql -uadrc-user -padrc-pw -Dadrc