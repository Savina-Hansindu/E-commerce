@echo off
set JAVA_HOME=c:\Program Files\Java\jdk-23
set PATH=%JAVA_HOME%\bin;c:\Program Files\NetBeans-23\netbeans\java\maven\bin;%PATH%
call mvn clean compile -B > compile_result.log 2>&1
echo EXIT CODE: %ERRORLEVEL%
type compile_result.log | findstr /i "ERROR BUILD"
