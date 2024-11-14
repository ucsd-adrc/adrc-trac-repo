param(
    [switch]$asAdmin = $false,
    [switch]$shell = $false
)

# Connect to an interactive postgres Shell session on the db container
# 
# Docker command:
#   exec                    execute a command on a running container
# 
# Docker command args:
#   -(i)nteractive:         specify an executable to run (/bin/bash to interpret command)
#   -(t)ty:                 allocates a psuedo tty (terminal) for interacting w/ user input
# 
# Command:
#   psql                    shell for interacting w/ postgres server
# 
# Command args (w/ defaults):
#   -Uadrc-user             (u)ser:     adrc_user   | adrc-admin
#   -dadrc                  (d)atabase: adrc

$user = if ($asAdmin) { "adrc-admin" } else { "adrc_user" }

$exec_cmd = "psql -U$user -dadrc"

if ($shell) {
    $exec_cmd = "/bin/bash"
}

docker exec -it adrc-sql /bin/bash -c $exec_cmd