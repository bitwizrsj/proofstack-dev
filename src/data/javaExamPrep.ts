import { Challenge } from "./zeroToHeroJava";

export const JAVA_EXAM_PREP_CATEGORIES = [
  {
    id: "exam-core",
    name: "Enterprise Core Java & OOP Exam Prep",
    description: "Multi-file object-oriented design, business domain modeling, encapsulation, fee automation, and discount calculation.",
    count: 1,
    icon: "ShieldAlert",
  },
];

const COURSE_JAVA = `// DO NOT MODIFY THE CODE PROVIDED TO YOU

public class Course {
    private String courseAuthor;
    private boolean skillRequisite;
    private String courseName;

    public Course(String courseAuthor, boolean skillRequisite, String courseName) {
        this.courseAuthor = courseAuthor;
        this.skillRequisite = skillRequisite;
        this.courseName = courseName;
    }

    public String getCourseAuthor() {
        return this.courseAuthor;
    }

    public int identifyCourseFee() {
        return this.skillRequisite
            ? this.courseName.equals("Ethical-Hacking") ? 2500
            : this.courseName.equals("Java-Development") ? 3500
            : this.courseName.equals("Deep-Learning") ? 4500 : -1
            : -1;
    }

    @Override
    public String toString() {
        return "Course{courseAuthor=" + this.courseAuthor
            + ", skillRequisite=" + this.skillRequisite
            + ", courseName=" + this.courseName + "}";
    }
}
`;

const CERTIFICATION_JAVA = `// DO NOT MODIFY THE CODE PROVIDED TO YOU

public class Certification {

    private static int counter = 1001;
    private String certificationId;
    private Course course;
    private String modeOfCertification;
    private double certificationFee;

    public Certification(Course course, String modeOfCertification) {
        this.course = course;
        this.modeOfCertification = modeOfCertification;
    }

    public String getCertificationId() {
        return this.certificationId;
    }

    public double getCertificationFee() {
        return this.certificationFee;
    }

    public Course getCourse() {
        return this.course;
    }

    public void setCertificationId(String certificationId) {
        this.certificationId = certificationId;
    }

    public void setCertificationFee(double certificationFee) {
        this.certificationFee = certificationFee;
    }

    public void generateCertificationId() {
        this.certificationId = this.course.getCourseAuthor().substring(0, 2).toUpperCase() + counter++;
    }

    public int identifyModeOfCertificationFee() {
        int fee = -1;

        if (this.course.identifyCourseFee() != 0) {
            if (this.modeOfCertification.equals("Assessment-Center")) {
                fee = 250;
            } else if (this.modeOfCertification.equals("Desk")) {
                fee = 350;
            } else if (this.modeOfCertification.equals("Intermediate")) {
                fee = 450;
            }
        }

        return fee;
    }
}
`;

const EMPLOYEE_JAVA = `// DO NOT MODIFY THE CODE PROVIDED TO YOU UNLESS INSTRUCTED

public class Employee {

    private static String[][] courseTypeArr = {
        {"Concept-Based", "Hands-On", "Hybrid"},
        {"200.0", "500.0", "1000.0"}
    };

    private String employeeName;
    private String employeeType;
    private String orgName;
    private String reqCourseType;

    public Employee(String employeeName, String employeeType,
                    String orgName, String reqCourseType) {
        this.employeeName = employeeName;
        this.employeeType = employeeType;
        this.orgName = orgName;
        this.reqCourseType = reqCourseType;
    }

    public boolean validateEmployee() {
        if (this.employeeName != null && this.employeeName.length() > 3) {
            if (this.employeeType != null && (this.employeeType.equalsIgnoreCase("Trainee")
                || this.employeeType.equalsIgnoreCase("Regular"))) {
                return true;
            }
        }
        return false;
    }

    public Integer identifyDiscountPercent(Certification certification) {
        int discountPercent = 0;

        if (this.validateEmployee()) {
            discountPercent = 10;
        }

        // Change the return statement accordingly
        return null;
    }

    public void calculateTotalFee(Certification certification) {

        // Implement your logic here

    }

    @Override
    public String toString() {
        return "Employee{employeeName=" + this.employeeName
            + ", employeeType=" + this.employeeType
            + ", orgName=" + this.orgName
            + ", reqCourseType=" + this.reqCourseType + "}";
    }
}
`;

const TESTER_JAVA = `import java.util.Scanner;

public class Tester {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (sc.hasNext()) {
            String employeeName = sc.next();
            String employeeType = sc.next();
            String orgName = sc.next();
            String reqCourseType = sc.next();
            String courseAuthor = sc.next();
            boolean skillRequisite = sc.nextBoolean();
            String courseName = sc.next();
            String modeOfCertification = sc.next();

            Employee empRef = new Employee(employeeName, employeeType, orgName, reqCourseType);
            Course courseRef = new Course(courseAuthor, skillRequisite, courseName);
            Certification certificationRef = new Certification(courseRef, modeOfCertification);

            empRef.calculateTotalFee(certificationRef);

            System.out.println("Eligible Discount Percent: "
                + empRef.identifyDiscountPercent(certificationRef));
            System.out.println("Certification Id: "
                + certificationRef.getCertificationId());
            System.out.println("Certification Fee: "
                + certificationRef.getCertificationFee());
        } else {
            Employee empRef = new Employee("Jasmine", "TraiNEe",
                                           "InFosYs", "Hands-On");

            Course courseRef = new Course("Peter", true,
                                          "Ethical-Hacking");

            Certification certificationRef =
                new Certification(courseRef, "Desk");

            empRef.calculateTotalFee(certificationRef);

            System.out.println("Eligible Discount Percent: "
                + empRef.identifyDiscountPercent(certificationRef));

            System.out.println("Certification Id: "
                + certificationRef.getCertificationId());

            System.out.println("Certification Fee: "
                + certificationRef.getCertificationFee());
        }
        sc.close();
    }
}
`;

export const ALL_JAVA_EXAM_PREP_QUESTIONS: Challenge[] = [
  {
    id: 2001,
    title: "UpSkill Course Certification & Discount Calculator",
    category: "exam-core",
    categoryIndex: 1,
    categoryName: "Enterprise Core Java & OOP Exam Prep",
    slug: "java-exam-q1-upskill-certification-fee",
    difficulty: "hard",
    description: `# Object Oriented Programming [5 Marks]

Problem Description:

"UpSkill" global educational organization offers training and certification. To get certified, users must take a prerequisite course and pay fees for both. Automate fee calculation based on the given class diagram.

## Notes

- DO NOT include any extra instance/static variables and instance/static methods in the given classes.
- Case-sensitive comparison is to be done if not explicitly mentioned.
- DO NOT change any value or case of the given variables.
- NO NEED to validate the assumption.
- In the derived classes, the order of passing arguments to the constructor would be base class variables followed by derived class variables.

## Course class

| Method Name | Implementation Details |
| --- | --- |
| \`identifyCourseFee(): int\` | Code provided, no need to implement |

## Certification class

| Method Name | Implementation Details |
| --- | --- |
| \`generateCertificationId(): void\` | Code provided, no need to implement |
| \`identifyModeOfCertificationFee(): int\` | Code provided, no need to implement |

## Employee class

| Method Name | Implementation Details |
| --- | --- |
| \`validateEmployee(): boolean\` | Code provided, no need to implement |
| \`identifyDiscountPercent(certification: Certification): Integer\` | Code provided, enhance as per requirement |
| \`calculateTotalFee(certification: Certification): void\` | Need to be implemented |

## Requirements

### calculateTotalFee(certification: Certification): void

- Invoke the \`identifyCourseFee()\` method of Course class to identify the courseFee (double).
- Identify basicFee (int) as 5000 currency.
- Invoke the \`validateEmployee()\` method.
- If the invoked method returns true and courseFee is not -1.0:
  - For reqCourseType present as one of the elements of first array of courseTypeArr, identify cost (double) as the corresponding fee from the second array of courseTypeArr. Perform case-sensitive comparison.
  - Update the cost by adding the identified basicFee and courseFee.
  - Check if employeeType is "Trainee" and orgName is "Infosys", then update cost by deducting an amount of 2000.0 currency from cost.
  - Set the certificationFee of Certification class with the identified cost.
  - Invoke generateCertificationId() method of Certification class to generate the certificationId. Perform case-insensitive comparison for employeeType and orgName.
- Otherwise, set certificationFee to -1.0 and certificationId to "NA" in uppercase.

Assumption: only valid value of reqCourseType is provided.

### Example

If employeeName is "Jasmine", employeeType is "TraiNEe", orgName is "InFosYs", reqCourseType is "Hands-On", courseAuthor is "Peter", skillRequisite is true, courseName is "Ethical-Hacking" and modeOfCertification is "Desk" then the certificationFee would be 6000.0 currency, the certificationId would be "PE1001" (considering it to be the first certificationId generated).

## courseTypeArr

courseTypeArr is a static array (String[][]) where the first array contains available course types and second array contains the corresponding fee as its elements and the initial value of courseTypeArr is given below:

\`\`\`java
courseTypeArr = {
    {"Concept-Based", "Hands-On", "Hybrid"},
    {"200.0", "500.0", "1000.0"}
};
\`\`\`

## identifyDiscountPercent(certification: Certification): Integer

The current implementation of this method sets discount of 10 if the employee is valid. Otherwise, it sets it to 0.

Enhance the logic to provide an additional discount percent as per the below requirements:

- If the mode fee identified by the \`identifyModeOfCertificationFee()\` method of Certification class is at least 350 currency, then provide an additional discount of 5.
- Identify additional discount based on the course fee determined by \`identifyCourseFee()\` method of Course class, as per the table below:

| Course fee | Additional discount |
| --- | --- |
| 4500 and above | 10 |
| Between 3500 (inclusive) and 4500 (exclusive) | 7 |
| Between 2500 (inclusive) and 3500 (exclusive) | 5 |

- Return the final discount percent.

### Example

If employeeName is "Jasmine", employeeType is "TraiNEe", orgName is "InFosYs", reqCourseType is "Hands-On", courseAuthor is "Peter", skillRequisite is true, courseName is "Ethical-Hacking" and modeOfCertification is "Desk" the mode fee identified by identifyModeOfCertificationFee() method would be 350 currency and course fee identified by identifyCourseFee() would be 2500 currency then the identified discount percent would be 20.`,
    expectedBehavior: `Implement calculateTotalFee(Certification) and enhance identifyDiscountPercent(Certification) in Employee.java as specified. Your solution must pass all boundary conditions, discounts, case-sensitivity rules, and error conditions.`,
    starterCode: JSON.stringify({
      "/Course.java": COURSE_JAVA,
      "/Certification.java": CERTIFICATION_JAVA,
      "/Employee.java": EMPLOYEE_JAVA,
      "/Tester.java": TESTER_JAVA,
    }),
    hints: [
      "In Employee.java, calculateTotalFee() should check validateEmployee() and courseFee != -1.0. If true, match reqCourseType case-sensitively in courseTypeArr[0] to get its fee.",
      "Check employeeType.equalsIgnoreCase(\"Trainee\") && orgName.equalsIgnoreCase(\"Infosys\") to deduct 2000.0 from cost.",
      "In identifyDiscountPercent(), base discount is 10 for valid employees. Add 5 if identifyModeOfCertificationFee() >= 350. Then check course fee tiers (>= 4500: +10, >= 3500: +7, >= 2500: +5).",
      "If the employee is invalid or courseFee is -1.0, calculateTotalFee() must set certificationFee to -1.0 and certificationId to \"NA\".",
    ],
    explanationQuestions: [
      "How did you implement the case-sensitive check for reqCourseType versus the case-insensitive check for employeeType and orgName?",
      "Why is the discount returned as an Integer and how did you prevent NullPointerExceptions when calling methods on the certification or course object?",
      "How does the encapsulation design ensure that course fees and mode fees cannot be tampered with directly by client code?",
    ],
    active: true,
    testCases: [
      // TC 1 (Public): Example from problem statement
      {
        input: "Jasmine TraiNEe InFosYs Hands-On Peter true Ethical-Hacking Desk",
        expectedOutput: "Eligible Discount Percent: 20\nCertification Id: PE1001\nCertification Fee: 6000.0",
        isHidden: false,
      },
      // TC 2 (Public): Regular employee at Infosys with Concept-Based and Java-Development
      {
        input: "Alice Regular Infosys Concept-Based Robert true Java-Development Assessment-Center",
        expectedOutput: "Eligible Discount Percent: 17\nCertification Id: RO1001\nCertification Fee: 8700.0",
        isHidden: false,
      },
      // TC 3 (Public): Trainee at TCS with Deep-Learning, Hybrid, Intermediate
      {
        input: "Marcus Trainee TCS Hybrid Sarah true Deep-Learning Intermediate",
        expectedOutput: "Eligible Discount Percent: 25\nCertification Id: SA1001\nCertification Fee: 10500.0",
        isHidden: false,
      },
      // TC 4 (Hidden): Trainee at Infosys with Deep-Learning, Hybrid, Intermediate (with 2000 deduction)
      {
        input: "Vikram Trainee Infosys Hybrid Nathan true Deep-Learning Intermediate",
        expectedOutput: "Eligible Discount Percent: 25\nCertification Id: NA1001\nCertification Fee: 8500.0",
        isHidden: true,
      },
      // TC 5 (Hidden): Invalid employee name length = 3 ("Amy")
      {
        input: "Amy Trainee Infosys Hands-On Peter true Ethical-Hacking Desk",
        expectedOutput: "Eligible Discount Percent: 0\nCertification Id: NA\nCertification Fee: -1.0",
        isHidden: true,
      },
      // TC 6 (Hidden): Invalid employee name length = 2 ("Al")
      {
        input: "Al Regular Infosys Hands-On Peter true Ethical-Hacking Desk",
        expectedOutput: "Eligible Discount Percent: 0\nCertification Id: NA\nCertification Fee: -1.0",
        isHidden: true,
      },
      // TC 7 (Hidden): Invalid employee type ("Intern")
      {
        input: "Praveen Intern Infosys Hands-On Peter true Ethical-Hacking Desk",
        expectedOutput: "Eligible Discount Percent: 0\nCertification Id: NA\nCertification Fee: -1.0",
        isHidden: true,
      },
      // TC 8 (Hidden): Invalid employee type ("Consultant")
      {
        input: "Karthik Consultant Infosys Hands-On Peter true Ethical-Hacking Desk",
        expectedOutput: "Eligible Discount Percent: 0\nCertification Id: NA\nCertification Fee: -1.0",
        isHidden: true,
      },
      // TC 9 (Hidden): Skill requisite is false -> Course fee is -1
      {
        input: "Deepak Trainee Infosys Hands-On Peter false Ethical-Hacking Desk",
        expectedOutput: "Eligible Discount Percent: 15\nCertification Id: NA\nCertification Fee: -1.0",
        isHidden: true,
      },
      // TC 10 (Hidden): Skill requisite is false with Assessment-Center (< 350)
      {
        input: "Deepak Trainee Infosys Hands-On Peter false Ethical-Hacking Assessment-Center",
        expectedOutput: "Eligible Discount Percent: 10\nCertification Id: NA\nCertification Fee: -1.0",
        isHidden: true,
      },
      // TC 11 (Hidden): Unknown course name ("Cloud-Computing") -> Course fee -1
      {
        input: "Suresh Trainee Infosys Hands-On Peter true Cloud-Computing Desk",
        expectedOutput: "Eligible Discount Percent: 15\nCertification Id: NA\nCertification Fee: -1.0",
        isHidden: true,
      },
      // TC 12 (Hidden): Concept-Based with Trainee Infosys Ethical-Hacking Desk
      {
        input: "Rohit Trainee Infosys Concept-Based Kevin true Ethical-Hacking Desk",
        expectedOutput: "Eligible Discount Percent: 20\nCertification Id: KE1001\nCertification Fee: 5700.0",
        isHidden: true,
      },
      // TC 13 (Hidden): Hybrid with Trainee Infosys Ethical-Hacking Desk
      {
        input: "Rohit Trainee Infosys Hybrid Kevin true Ethical-Hacking Desk",
        expectedOutput: "Eligible Discount Percent: 20\nCertification Id: KE1001\nCertification Fee: 6500.0",
        isHidden: true,
      },
      // TC 14 (Hidden): Concept-Based with Regular TCS Java-Development Desk
      {
        input: "Aditya Regular TCS Concept-Based Brian true Java-Development Desk",
        expectedOutput: "Eligible Discount Percent: 22\nCertification Id: BR1001\nCertification Fee: 8700.0",
        isHidden: true,
      },
      // TC 15 (Hidden): Hands-On with Regular TCS Java-Development Assessment-Center
      {
        input: "Aditya Regular TCS Hands-On Brian true Java-Development Assessment-Center",
        expectedOutput: "Eligible Discount Percent: 17\nCertification Id: BR1001\nCertification Fee: 9000.0",
        isHidden: true,
      },
      // TC 16 (Hidden): Hybrid with Regular Wipro Java-Development Intermediate
      {
        input: "Aditya Regular Wipro Hybrid Brian true Java-Development Intermediate",
        expectedOutput: "Eligible Discount Percent: 22\nCertification Id: BR1001\nCertification Fee: 9500.0",
        isHidden: true,
      },
      // TC 17 (Hidden): Deep-Learning with Concept-Based and Trainee at Cognizant (no Infosys deduction)
      {
        input: "Meera Trainee Cognizant Concept-Based David true Deep-Learning Desk",
        expectedOutput: "Eligible Discount Percent: 25\nCertification Id: DA1001\nCertification Fee: 9700.0",
        isHidden: true,
      },
      // TC 18 (Hidden): Deep-Learning with Hands-On and Regular at Infosys (no Trainee deduction)
      {
        input: "Meera Regular Infosys Hands-On David true Deep-Learning Assessment-Center",
        expectedOutput: "Eligible Discount Percent: 20\nCertification Id: DA1001\nCertification Fee: 10000.0",
        isHidden: true,
      },
      // TC 19 (Hidden): Case insensitivity check for TRAINEE and INFOSYS
      {
        input: "Ananya TRAINEE INFOSYS Hands-On Peter true Ethical-Hacking Desk",
        expectedOutput: "Eligible Discount Percent: 20\nCertification Id: PE1001\nCertification Fee: 6000.0",
        isHidden: true,
      },
      // TC 20 (Hidden): Case insensitivity check for rEgUlAr
      {
        input: "Ananya rEgUlAr Google Hands-On Peter true Ethical-Hacking Desk",
        expectedOutput: "Eligible Discount Percent: 20\nCertification Id: PE1001\nCertification Fee: 8000.0",
        isHidden: true,
      },
      // TC 21 (Hidden): Course author with lowercase leading ("alan") -> uppercase substring "AL"
      {
        input: "Sneha Regular Accenture Hands-On alan true Java-Development Desk",
        expectedOutput: "Eligible Discount Percent: 22\nCertification Id: AL1001\nCertification Fee: 9000.0",
        isHidden: true,
      },
      // TC 22 (Hidden): Course author ("Zoe") -> "ZO"
      {
        input: "Sneha Regular Accenture Hands-On Zoe true Java-Development Desk",
        expectedOutput: "Eligible Discount Percent: 22\nCertification Id: ZO1001\nCertification Fee: 9000.0",
        isHidden: true,
      },
      // TC 23 (Hidden): Employee name length 4 ("John") is valid (> 3)
      {
        input: "John Trainee Infosys Hands-On Peter true Ethical-Hacking Desk",
        expectedOutput: "Eligible Discount Percent: 20\nCertification Id: PE1001\nCertification Fee: 6000.0",
        isHidden: true,
      },
      // TC 24 (Hidden): Unknown mode ("Online") -> mode fee -1 (< 350)
      {
        input: "Pooja Regular Infosys Hands-On Peter true Ethical-Hacking Online",
        expectedOutput: "Eligible Discount Percent: 15\nCertification Id: PE1001\nCertification Fee: 8000.0",
        isHidden: true,
      },
      // TC 25 (Hidden): Unknown mode ("Online") with Deep-Learning
      {
        input: "Pooja Regular Infosys Hands-On Peter true Deep-Learning Online",
        expectedOutput: "Eligible Discount Percent: 20\nCertification Id: PE1001\nCertification Fee: 10000.0",
        isHidden: true,
      },
      // TC 26 (Hidden): Trainee Infosys with Concept-Based and Deep-Learning Assessment-Center
      {
        input: "Rahul Trainee Infosys Concept-Based Linda true Deep-Learning Assessment-Center",
        expectedOutput: "Eligible Discount Percent: 20\nCertification Id: LI1001\nCertification Fee: 7700.0",
        isHidden: true,
      },
      // TC 27 (Hidden): Trainee Infosys with Hybrid and Java-Development Intermediate
      {
        input: "Rahul Trainee Infosys Hybrid Linda true Java-Development Intermediate",
        expectedOutput: "Eligible Discount Percent: 22\nCertification Id: LI1001\nCertification Fee: 7500.0",
        isHidden: true,
      },
      // TC 28 (Hidden): Invalid employee name ("A") with skillRequisite false
      {
        input: "A Trainee Infosys Hands-On Peter false Ethical-Hacking Desk",
        expectedOutput: "Eligible Discount Percent: 0\nCertification Id: NA\nCertification Fee: -1.0",
        isHidden: true,
      },
    ],
  },
];
