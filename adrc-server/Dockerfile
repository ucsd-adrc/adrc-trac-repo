FROM rockylinux:9.3

WORKDIR /adrc
COPY ./shib_rpm ./
RUN touch /etc/yum.repos.d/shibboleth.repo
RUN cat ./shib_rpm > /etc/yum.repos.d/shibboleth.repo
RUN dnf -y install httpd shibboleth mod_ssl
RUN echo "ServerName localhost" >> /etc/httpd/conf/httpd.conf
RUN echo "IncludeOptional adrc/*" >> /etc/httpd/conf/httpd.conf 
RUN mkdir -p certs
COPY ./shib_files/. /etc/shibboleth/
COPY ./http_config/. /etc/httpd/conf.d/
COPY ./start.sh ./
CMD bash -C './start.sh';'bash'
