FROM rockylinux:9.3

WORKDIR /adrc
COPY ./shib_rpm ./
RUN touch /etc/yum.repos.d/shibboleth.repo
RUN cat ./shib_rpm > /etc/yum.repos.d/shibboleth.repo
RUN dnf -y install httpd shibboleth mod_ssl 
COPY ./shib_config/. /etc/shibboleth/
# COPY ./http_config/. /etc/httpd/conf.d/
COPY ./start.sh ./
CMD bash -C './start.sh';'bash'
