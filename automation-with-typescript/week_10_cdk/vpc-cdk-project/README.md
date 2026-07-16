# Week 10 – Automation with TypeScript

## Overview

This project introduces the fundamentals of JavaScript, TypeScript, and Infrastructure as Code (IaC) using the AWS Cloud Development Kit (AWS CDK). Throughout the lab exercises, I learned how to automate AWS infrastructure deployments using TypeScript while applying cloud architecture and security best practices.

The project focused on building cloud infrastructure programmatically instead of manually configuring resources through the AWS Management Console.

---

## Learning Objectives

- Understand JavaScript and TypeScript fundamentals
- Learn variables, constants, data types, and functions
- Apply control flow using conditional statements and loops
- Install and configure AWS CDK
- Build AWS infrastructure using TypeScript
- Create reusable CDK constructs and stacks
- Deploy cloud resources using Infrastructure as Code (IaC)
- Validate and troubleshoot AWS deployments


---

# CDK TypeScript project

CDK development with TypeScript.

The `cdk.json` file tells the CDK Toolkit how to execute your app.

## Useful commands

* `npm run build`   compile typescript to js
* `npm run watch`   watch for changes and compile
* `npm run test`    perform the jest unit tests
* `npx cdk deploy`  deploy this stack to your default AWS account/region
* `npx cdk diff`    compare deployed stack with current state
* `npx cdk synth`   emits the synthesized CloudFormation template

---

## Technologies Used

- TypeScript
- JavaScript
- AWS CDK
- AWS CloudFormation
- Amazon VPC
- Amazon EC2
- Amazon RDS
- Visual Studio Code
- PowerShell
- Git
- GitHub

---

## Topics Covered

### JavaScript & TypeScript Fundamentals

- JavaScript vs Python syntax
- Variables
- Constants
- Data types
- Functions
- If/Else statements
- For loops
- While loops

---

### AWS CDK Fundamentals

- Introduction to AWS CDK
- CDK installation
- CDK project initialization
- CDK stacks
- CDK constructs

---

### Infrastructure as Code

Built AWS infrastructure entirely with AWS CDK using TypeScript, including:

- Secure Amazon VPC
- Public and private subnets
- Updated VPC architecture
- Amazon EC2 instances
- Amazon RDS database deployment
- Resource validation and deployment

---

## Hands-on Labs

Completed the following practical exercises:

- Build a secure VPC using AWS CDK
- Update an existing VPC architecture
- Deploy EC2 instances
- Validate CloudFormation resources
- Add a second EC2 instance in a private subnet (Availability Zone 2)
- Deploy an Amazon RDS instance into the database subnet

---

## Skills Demonstrated

- Infrastructure as Code (IaC)
- Cloud Automation
- AWS CDK Development
- TypeScript Programming
- Cloud Architecture
- AWS Networking
- Amazon VPC
- Amazon EC2
- Amazon RDS
- Cloud Deployment Validation
- Git Version Control
- Problem Solving
- Debugging

---

## Key Takeaways

This project strengthened my understanding of how modern cloud environments are deployed using code rather than manual configuration. Using AWS CDK and TypeScript, I gained practical experience designing reusable cloud infrastructure, deploying AWS resources consistently, and validating deployments through Infrastructure as Code practices.

---

## Screenshots

### Week 10 Course Completion

![Week 10 Progress](screenshots/week10-progress1.png)

![AWS CDK Modules](screenshots/week10-progress2.png)

![Practical Exercises](screenshots/week10-progress3.png)

---

## Repository Structure

```
Week10-Automation-with-TypeScript/
│
├── bin/
├── lib/
│   ├── vpc-stack.ts
│   ├── ec2-stack.ts
│   ├── rds-stack.ts
│   └── constructs.ts
│
├── test/
├── screenshots/
├── package.json
├── tsconfig.json
├── cdk.json
└── README.md
```

---

## Author

**Gloria Page**

Cloud Security Engineer | AI Agents| AWS Cloud Technologies Graduate Student

GitHub: https://github.com/Gees1902
