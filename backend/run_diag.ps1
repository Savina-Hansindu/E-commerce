$env:JAVA_HOME="c:\Program Files\Java\jdk-23"
$env:PATH="$env:JAVA_HOME\bin;c:\Program Files\NetBeans-23\netbeans\java\maven\bin;$env:PATH"
cd "c:\Users\MSI\Desktop\E commerce\backend"
Start-Job -ScriptBlock { 
    mvn spring-boot:run -e -X *> ..\backend_diagnostic.log 
} | Wait-Job -Timeout 30
