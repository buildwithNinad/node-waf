# Commands Used To Test The Script

I ran my local server on port 8090 so the commands contains localhost:8090. If you are using some other prots then do not forget to change the port from app.js.

Test for SQL Injection
- http://localhost:8090/?user=admin'-- 

Test for XSS (Cross-Site Scripting)
- http://localhost:8090/?search=<script>alert('xss')</script>

Test for LFI (Local File Inclusion)
- http://localhost:8080/?file=../../etc/passwd

Test for Blacklist
- Add IP 127.0.0.1 in blacklist.json

Test for Whitelist
- Add IP 127.0.0.1 in whitelist.json

# Screenshots

Access Logs

![](https://cdn.discordapp.com/attachments/1160261615929802883/1394257133238882448/image.png?ex=687626a4&is=6874d524&hm=bb3c50169487e8bd9dc8d40e9498303163a37dfaff9278746d5fc1b0f72c3b61&)

WAF Logs

![](https://cdn.discordapp.com/attachments/1160261615929802883/1394257286465060996/image.png?ex=687626c9&is=6874d549&hm=7e6875af1109a6479dba460b11c63bd21068cb97b4d21d686e2efde854756892&)

changes