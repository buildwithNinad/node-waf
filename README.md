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

