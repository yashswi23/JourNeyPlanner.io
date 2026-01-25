//
//package com.journeyplanner.journeyplanner.cli;
//
//import org.springframework.boot.CommandLineRunner;
//import org.springframework.context.annotation.Profile;
//import org.springframework.http.*;
//import org.springframework.stereotype.Component;
//import org.springframework.web.client.RestTemplate;
//import java.util.*;
//@Component
//@Profile("cli")
//public class JourneyCLI implements CommandLineRunner {
//
//    private final Scanner scanner = new Scanner(System.in);
//    private final RestTemplate restTemplate = new RestTemplate();
//
//    private final String USER_SERVICE_URL = "http://localhost:8081/users";
//    private final String JOURNEY_SERVICE_URL = "http://localhost:8082/journeys";
//
//    private String loggedInUsername = null;
//    @Override
//    public void run(String... args) {
//        boolean running = true;
//        while (running) {
//            printMenu();
//            String choiceInput = scanner.nextLine().trim();
//            if (choiceInput.equalsIgnoreCase("q")) break;
//
//            int choice;
//            try {
//                choice = Integer.parseInt(choiceInput);
//            } catch (NumberFormatException e) {
//                System.out.println("❌ Invalid choice, enter a number.");
//                continue;
//            }
//
//            switch (choice) {
//                case 1 -> registerUser();
//                case 2 -> loginUser();
//                case 3 -> addJourney();
//                case 4 -> listJourneys();
//                case 5 -> getJourneyById();
//                case 6 -> updateJourney();
//                case 7 -> deleteJourney();
//                case 8 -> searchJourneyBySource();
//                case 9 -> searchJourneyByDestination();
//                case 0 -> {
//                    running = false;
//                    System.out.println("👋 Exiting CLI...");
//                }
//                default -> System.out.println("❌ Invalid choice!");
//            }
//        }
//        scanner.close();
//    }
//    private void printMenu() {
//        System.out.println("\n===== Microservices CLI =====");
//        System.out.println("1. Register User");
//        System.out.println("2. Login User");
//        System.out.println("3. Add Journey");
//        System.out.println("4. List All Journeys");
//        System.out.println("5. Get Journey by ID");
//        System.out.println("6. Update Journey");
//        System.out.println("7. Delete Journey");
//        System.out.println("8. Search Journey by Source");
//        System.out.println("9. Search Journey by Destination");
//        System.out.println("0. Exit");
//        System.out.print("Enter choice: ");
//    }
//    // ---------------- USER SERVICE ----------------
//    private void registerUser() {
//        System.out.print("Enter username: ");
//        String username = scanner.nextLine();
//        System.out.print("Enter password: ");
//        String password = scanner.nextLine();
//
//        var user = new HashMap<String, String>();
//        user.put("username", username);
//        user.put("password", password);
//
//        try {
//            ResponseEntity<String> response = restTemplate.postForEntity(USER_SERVICE_URL + "/register", user, String.class);
//            System.out.println("✅ User Registered: " + response.getBody());
//        } catch (Exception e) {
//            System.out.println("❌ Registration failed: " + e.getMessage());
//        }
//    }
//
//    private void loginUser() {
//        System.out.print("Enter username: ");
//        String username = scanner.nextLine();
//        System.out.print("Enter password: ");
//        String password = scanner.nextLine();
//
//        try {
//            ResponseEntity<String> response = restTemplate.postForEntity(
//                    USER_SERVICE_URL + "/login?username=" + username + "&password=" + password,
//                    null, String.class);
//            if (response.getStatusCode() == HttpStatus.OK) {
//                System.out.println("✅ Login successful!");
//                loggedInUsername = username;
//            }
//        } catch (Exception e) {
//            System.out.println("❌ Login failed: " + e.getMessage());
//        }
//    }
//
//    // ---------------- JOURNEY SERVICE ----------------
//    private void addJourney() {
//        if (!checkLogin()) return;
//
//        System.out.print("Source: ");
//        String source = scanner.nextLine();
//        System.out.print("Destination: ");
//        String destination = scanner.nextLine();
//        System.out.print("Date (YYYY-MM-DD): ");
//        String date = scanner.nextLine();
//        System.out.print("Mode of Travel: ");
//        String mode = scanner.nextLine();
//
//        var journey = new HashMap<String, String>();
//        journey.put("source", source);
//        journey.put("destination", destination);
//        journey.put("date", date);
//        journey.put("modeOfTravel", mode);
//
//        try {
//            ResponseEntity<Map> response = restTemplate.postForEntity(JOURNEY_SERVICE_URL, journey, Map.class);
//            System.out.println("✅ Journey Added with ID: " + response.getBody().get("id"));
//        } catch (Exception e) {
//            System.out.println("Add Journey failed: " + e.getMessage());
//        }
//    }
//
//    private void listJourneys() {
//        try {
//            ResponseEntity<Map[]> response = restTemplate.getForEntity(JOURNEY_SERVICE_URL, Map[].class);
//            printJourneyTable(response.getBody());
//        } catch (Exception e) {
//            System.out.println("Fetch journeys failed: " + e.getMessage());
//        }
//    }
//
//    private void getJourneyById() {
//        System.out.print("Journey ID: ");
//        String id = scanner.nextLine();
//        try {
//            ResponseEntity<Map> response = restTemplate.getForEntity(JOURNEY_SERVICE_URL + "/" + id, Map.class);
//            printJourneyTable(new Map[]{response.getBody()});
//        } catch (Exception e) {
//            System.out.println("❌ Fetch journey failed: " + e.getMessage());
//        }
//    }
//
//    private void updateJourney() {
//        System.out.print("Journey ID to update: ");
//        String id = scanner.nextLine();
//
//        var journey = new HashMap<String, String>();
//        System.out.print("New Source (blank to skip): ");
//        String source = scanner.nextLine();
//        if (!source.isBlank()) journey.put("source", source);
//        System.out.print("New Destination (blank to skip): ");
//        String dest = scanner.nextLine();
//        if (!dest.isBlank()) journey.put("destination", dest);
//        System.out.print("New Date (blank to skip): ");
//        String date = scanner.nextLine();
//        if (!date.isBlank()) journey.put("date", date);
//        System.out.print("New Mode (blank to skip): ");
//        String mode = scanner.nextLine();
//        if (!mode.isBlank()) journey.put("modeOfTravel", mode);
//
//        try {
//            HttpEntity<Map<String, String>> entity = new HttpEntity<>(journey);
//            restTemplate.exchange(JOURNEY_SERVICE_URL + "/" + id, HttpMethod.PUT, entity, String.class);
//            System.out.println("✅ Journey Updated!");
//        } catch (Exception e) {
//            System.out.println("Update failed: " + e.getMessage());
//        }
//    }
//
//    private void deleteJourney() {
//        System.out.print("Journey ID to delete: ");
//        String id = scanner.nextLine();
//        try {
//            restTemplate.delete(JOURNEY_SERVICE_URL + "/" + id);
//            System.out.println("🗑 Journey Deleted!");
//        } catch (Exception e) {
//            System.out.println("Delete failed: " + e.getMessage());
//        }
//    }
//
//    private void searchJourneyBySource() {
//        System.out.print("Source to search: ");
//        String source = scanner.nextLine();
//        try {
//            ResponseEntity<Map[]> response = restTemplate.getForEntity(JOURNEY_SERVICE_URL + "/search/source/" + source, Map[].class);
//            printJourneyTable(response.getBody());
//        } catch (Exception e) {
//            System.out.println("❌ Search failed: " + e.getMessage());
//        }
//    }
//
//    private void searchJourneyByDestination() {
//        System.out.print("Destination to search: ");
//        String dest = scanner.nextLine();
//        try {
//            ResponseEntity<Map[]> response = restTemplate.getForEntity(JOURNEY_SERVICE_URL + "/search/destination/" + dest, Map[].class);
//            printJourneyTable(response.getBody());
//        } catch (Exception e) {
//            System.out.println("❌ Search failed: " + e.getMessage());
//        }
//    }
//
//    private boolean checkLogin() {
//        if (loggedInUsername == null) {
//            System.out.println("⚠️ Please login first!");
//            return false;
//        }
//        return true;
//    }
//
//    // ----------- TABLE PRINTER -----------
//    private void printJourneyTable(Map[] journeys) {
//        if (journeys == null || journeys.length == 0) {
//            System.out.println("⚠️ No journeys found!");
//            return;
//        }
//        System.out.printf("%-5s %-15s %-15s %-12s %-10s%n", "ID", "Source", "Destination", "Date", "Mode");
//        System.out.println("----------------------------------------------------------");
//        for (Map j : journeys) {
//            System.out.printf("%-5s %-15s %-15s %-12s %-10s%n",
//                    Optional.ofNullable(j.get("id")).orElse("N/A"),
//                    Optional.ofNullable(j.get("source")).orElse("N/A"),
//                    Optional.ofNullable(j.get("destination")).orElse("N/A"),
//                    Optional.ofNullable(j.get("date")).orElse("N/A"),
//                    Optional.ofNullable(j.get("modeOfTravel")).orElse("N/A")
//            );
//        }
//    }
//}
//
//
//

package com.journeyplanner.journeyplanner.cli;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Profile;
import org.springframework.http.*;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;

import java.util.*;

@Component
@Profile("cli")
public class JourneyCLI implements CommandLineRunner {

    private final Scanner scanner = new Scanner(System.in);
    private final RestTemplate restTemplate = new RestTemplate();

    private final String USER_SERVICE_URL = "http://localhost:8081/users";
    private final String JOURNEY_SERVICE_URL = "http://localhost:8082/journeys";

    private String loggedInUsername = null;

    @Override
    public void run(String... args) {
        boolean running = true;
        while (running) {
            printMenu();
            String choiceInput = scanner.nextLine().trim();
            if (choiceInput.equalsIgnoreCase("q"))
                break;

            int choice;
            try {
                choice = Integer.parseInt(choiceInput);
            } catch (NumberFormatException e) {
                System.out.println("❌ Invalid choice, enter a number.");
                continue;
            }

            switch (choice) {
                case 1 -> registerUser();
                case 2 -> {
                    if (loggedInUsername == null)
                        loginUser();
                    else
                        logoutUser();
                }
                case 3 -> addJourney();
                case 4 -> listJourneys();
                case 5 -> getJourneyById();
                case 6 -> updateJourney();
                case 7 -> deleteJourney();
                case 8 -> searchJourneyBySource();
                case 9 -> searchJourneyByDestination();
                case 0 -> {
                    running = false;
                    System.out.println("👋 Exiting CLI...");
                }
                default -> System.out.println("❌ Invalid choice!");
            }
        }
        scanner.close();
    }

    private void printMenu() {
        System.out.println("\n===== Microservices CLI =====");
        // Auth-related options
        System.out.println("1. Register User");
        if (loggedInUsername == null) {
            System.out.println("2. Login User");
        } else {
            System.out.println("Logged in as: " + loggedInUsername);
            System.out.println("2. Logout");
        }
        System.out.println("3. Add Journey");
        System.out.println("4. List All Journeys");
        System.out.println("5. Get Journey by ID");
        System.out.println("6. Update Journey");
        System.out.println("7. Delete Journey");
        System.out.println("8. Search Journey by Source");
        System.out.println("9. Search Journey by Destination");
        System.out.println("0. Exit");
        System.out.print("Enter choice: ");
    }

    // ---------------- USER SERVICE ----------------
    private void registerUser() {
        System.out.print("Enter username: ");
        String username = scanner.nextLine();
        System.out.print("Enter password: ");
        String password = scanner.nextLine();

        var user = new HashMap<String, String>();
        user.put("username", username);
        user.put("password", password);

        try {
            ResponseEntity<String> response = restTemplate.postForEntity(USER_SERVICE_URL + "/register", user,
                    String.class);
            System.out.println("✅ User Registered: " + response.getBody());
        } catch (Exception e) {
            System.out.println("❌ Registration failed: " + e.getMessage());
        }
    }

    private void loginUser() {
        System.out.print("Enter username: ");
        String username = scanner.nextLine();
        System.out.print("Enter password: ");
        String password = scanner.nextLine();

        try {
            ResponseEntity<String> response = restTemplate.postForEntity(
                    USER_SERVICE_URL + "/login?username=" + username + "&password=" + password,
                    null, String.class);
            if (response.getStatusCode() == HttpStatus.OK) {
                System.out.println("✅ Login successful!");
                loggedInUsername = username;
            }
        } catch (Exception e) {
            System.out.println("❌ Login failed: " + e.getMessage());
        }
    }

    private void logoutUser() {
        if (loggedInUsername == null) {
            System.out.println("⚠️ You're not logged in.");
            return;
        }
        System.out.println("👋 Logged out: " + loggedInUsername);
        loggedInUsername = null;
    }

    // ---------------- JOURNEY SERVICE ----------------
    private void addJourney() {
        if (!checkLogin())
            return;

        System.out.print("Source: ");
        String source = scanner.nextLine();
        System.out.print("Destination: ");
        String destination = scanner.nextLine();
        System.out.print("Date (YYYY-MM-DD): ");
        String date = scanner.nextLine();
        System.out.print("Mode of Travel: ");
        String mode = scanner.nextLine();

        var journey = new HashMap<String, String>();
        journey.put("source", source);
        journey.put("destination", destination);
        journey.put("date", date);
        journey.put("modeOfTravel", mode);

        try {
            ResponseEntity<Map<String, Object>> response = restTemplate.exchange(
                    JOURNEY_SERVICE_URL,
                    HttpMethod.POST,
                    new HttpEntity<>(journey),
                    new ParameterizedTypeReference<Map<String, Object>>() {
                    });
            Map<String, Object> body = response.getBody();
            Object id = body != null ? body.get("id") : null;
            System.out.println("✅ Journey Added" + (id != null ? (" with ID: " + id) : "!"));
        } catch (Exception e) {
            System.out.println("❌ Add Journey failed: " + e.getMessage());
        }
    }

    private void listJourneys() {
        try {
            ResponseEntity<List<Map<String, Object>>> response = restTemplate.exchange(
                    JOURNEY_SERVICE_URL,
                    HttpMethod.GET,
                    null,
                    new ParameterizedTypeReference<List<Map<String, Object>>>() {
                    });
            printJourneyTable(response.getBody());
        } catch (Exception e) {
            System.out.println("❌ Fetch journeys failed: " + e.getMessage());
        }
    }

    private void getJourneyById() {
        System.out.print("Journey ID: ");
        String id = scanner.nextLine();
        try {
            ResponseEntity<Map<String, Object>> response = restTemplate.exchange(
                    JOURNEY_SERVICE_URL + "/" + id,
                    HttpMethod.GET,
                    null,
                    new ParameterizedTypeReference<Map<String, Object>>() {
                    });
            Map<String, Object> body = response.getBody();
            printJourneyTable(body == null ? Collections.emptyList() : List.of(body));
        } catch (Exception e) {
            System.out.println("❌ Fetch journey failed: " + e.getMessage());
        }
    }

    private void updateJourney() {
        System.out.print("Journey ID to update: ");
        String id = scanner.nextLine();

        var journey = new HashMap<String, String>();
        System.out.print("New Source (blank to skip): ");
        String source = scanner.nextLine();
        if (!source.isBlank())
            journey.put("source", source);
        System.out.print("New Destination (blank to skip): ");
        String dest = scanner.nextLine();
        if (!dest.isBlank())
            journey.put("destination", dest);
        System.out.print("New Date (blank to skip): ");
        String date = scanner.nextLine();
        if (!date.isBlank())
            journey.put("date", date);
        System.out.print("New Mode (blank to skip): ");
        String mode = scanner.nextLine();
        if (!mode.isBlank())
            journey.put("modeOfTravel", mode);

        try {
            HttpEntity<Map<String, String>> entity = new HttpEntity<>(journey);
            restTemplate.exchange(JOURNEY_SERVICE_URL + "/" + id, HttpMethod.PUT, entity, String.class);
            System.out.println("✅ Journey Updated!");
        } catch (Exception e) {
            System.out.println("❌ Update failed: " + e.getMessage());
        }
    }

    private void deleteJourney() {
        System.out.print("Journey ID to delete: ");
        String id = scanner.nextLine();
        try {
            restTemplate.delete(JOURNEY_SERVICE_URL + "/" + id);
            System.out.println("🗑 Journey Deleted!");
        } catch (Exception e) {
            System.out.println("❌ Delete failed: " + e.getMessage());
        }
    }

    private void searchJourneyBySource() {
        System.out.print("Source to search: ");
        String source = scanner.nextLine();
        try {
            ResponseEntity<List<Map<String, Object>>> response = restTemplate.exchange(
                    JOURNEY_SERVICE_URL + "/search/source/" + source,
                    HttpMethod.GET,
                    null,
                    new ParameterizedTypeReference<List<Map<String, Object>>>() {
                    });
            printJourneyTable(response.getBody());
        } catch (Exception e) {
            System.out.println("❌ Search failed: " + e.getMessage());
        }
    }

    private void searchJourneyByDestination() {
        System.out.print("Destination to search: ");
        String dest = scanner.nextLine();
        try {
            ResponseEntity<List<Map<String, Object>>> response = restTemplate.exchange(
                    JOURNEY_SERVICE_URL + "/search/destination/" + dest,
                    HttpMethod.GET,
                    null,
                    new ParameterizedTypeReference<List<Map<String, Object>>>() {
                    });
            printJourneyTable(response.getBody());
        } catch (Exception e) {
            System.out.println("❌ Search failed: " + e.getMessage());
        }
    }

    private boolean checkLogin() {
        if (loggedInUsername == null) {
            System.out.println("⚠️ Please login first!");
            return false;
        }
        return true;
    }

    // ----------- TABLE PRINTER -----------
    private void printJourneyTable(List<Map<String, Object>> journeys) {
        if (journeys == null || journeys.isEmpty()) {
            System.out.println("⚠️ No journeys found!");
            return;
        }

        System.out.printf("%-5s %-15s %-15s %-12s %-10s%n", "ID", "Source", "Destination", "Date", "Mode");
        System.out.println("----------------------------------------------------------");
        for (Map<String, Object> j : journeys) {
            System.out.printf("%-5s %-15s %-15s %-12s %-10s%n",
                    Objects.toString(j.get("id"), "N/A"),
                    Objects.toString(j.get("source"), "N/A"),
                    Objects.toString(j.get("destination"), "N/A"),
                    Objects.toString(j.get("date"), "N/A"),
                    Objects.toString(j.get("modeOfTravel"), "N/A"));
        }
    }
}
