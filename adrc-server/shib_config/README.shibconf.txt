IIS users -- no special notes. Have a nice day!
 
Apache users -- You can add this section to your configuration to use the <RequestMapper> style configuration.
Also in general, please make sure to set "UseCanonicalName On" (see below)
 
# Send all traffic through mod_shib.
# This does by itself secure all traffic. What traffic is secured and how is configured in shibboleth2.xml
<Location />
AuthType shibboleth
require shibboleth
</Location>

#Actual access control rules can be added in shibboleth2.xml or in your Apache config:

#<Location /secure>
#  AuthType shibboleth
#  ShibRequestSetting requireSession 1
#  require shib-session
#</Location>


# Please use this to avoid any number of security/configuration/usability problems!
UseCanonicalName On

