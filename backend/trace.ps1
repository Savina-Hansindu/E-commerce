$env:JAVA_HOME="c:\Program Files\Java\jdk-23"
$env:PATH="$env:JAVA_HOME\bin;c:\Program Files\NetBeans-23\netbeans\java\maven\bin;$env:PATH"
& "c:\Program Files\NetBeans-23\netbeans\java\maven\bin\mvn.cmd" spring-boot:run -e *> maven_trace.txt
