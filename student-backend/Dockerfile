FROM eclipse-temurin:21-jre
WORKDIR /app
COPY target/student-backend-0.0.1-SNAPSHOT.jar app.jar
ENTRYPOINT ["java", "-Xmx384m", "-Dspring.profiles.active=prod", "-jar", "app.jar"]
