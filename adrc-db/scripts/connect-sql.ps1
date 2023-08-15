# Create and run temp MySQL client container to interact w/ adrc-sql
# 
# Arguments
# --rm:                 auto remove container afterwards
# --network=adrc-net:   join same network as adrc-sql
# -it:                  (i)nteractive (t)ty session
# 
# Image:
# mysql:8.0.33          version that latest tag points to at time of project
# 
# Command:
#   mysql               mysql shell for interacting w/ mysql server
# 
# Command args:
#   -hadrc-sql          (h)ostname: adrc-sql
#   -uadrc-user         (u)ser:     adrc-user
#   -padrc-pw           (p)assword: adrc-pw
#   adrc                (database): adrc
docker run --rm --network=adrc-net -it mysql:8.0.33 -hadrc-sql -uadrc-user -padrc-pw adrc