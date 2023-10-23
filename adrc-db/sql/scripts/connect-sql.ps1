param(
    [switch]$asAdmin = $false,
    [switch]$shell = $false,
    [ValidateSet("adrc", "test", "transfers")]$database
)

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
# Command args (w/ defaults):
#   -hadrc-sql              (h)ostname: adrc-sql
#   -uadrc-user             (u)ser:     adrc-user   | root
#   -padrc-pw               (p)assword: adrc-pw     | admin-secret
#   -Dadrc                  (database): adrc | test | transfers | ""

$user = if ($asAdmin) { "root" } else { "adrc-user" }
$pass = if ($asAdmin) { "admin-secret" } else { "adrc-pw" }

$exec_cmd = "mysql -hadrc-sql -u$user -p$pass"

if ($database) {
    $exec_cmd += " -D$database"
}

if ($shell) {
    $exec_cmd = "/bin/bash"
}

docker exec -it adrc-sql /bin/bash -c $exec_cmd