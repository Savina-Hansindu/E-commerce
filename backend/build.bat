@echo off
set JAVA_HOME=c:\Program Files\Java\jdk-23
set PATH=%JAVA_HOME%\bin;c:\Program Files\NetBeans-23\netbeans\java\maven\bin;%PATH%
call mvn clean compile > build_out.txt 2>&1
