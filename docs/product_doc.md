# Technical Documentation

Overview, architecture, and guide for the Lab DevOps project.

## Overview

**Support.io_labs** is an interactive learning environment designed to practice DevOps skills such as Terraform, Ansible, and Kubernetes. The platform allows users to execute "labs" in a simulated and secure environment, receiving real-time feedback.

The system uses **LocalStack** to simulate cloud resources (like AWS S3, Lambda, etc.) locally and **Docker** to isolate the execution of each lab, ensuring security and reproducibility.

## Key Features

### IaC Execution
Support for Terraform and Ansible, with an architecture extensible to other tools.

### Real-Time Feedback
Execution logs are streamed instantly to the user via WebSocket.

### Simulated Environment
Use of LocalStack to simulate cloud services without costs and with total security.

### Isolation via Docker
Each execution runs in an ephemeral container, ensuring a clean environment for every attempt.

### Learning Tracks
Organization of labs into logical sequences to guide user learning.

### Automatic Validation
Automatic verification of lab results to confirm success.

## Architecture

The project follows a layered architecture for separation of concerns:

- **Presentation Layer (API)**: Manages HTTP and WebSocket requests (Go, Echo).
- **Business Logic Layer (Service)**: Orchestrates business logic and lab flow.
- **Data Access Layer (Repository)**: Abstracts access to the SQLite database.
- **Execution Layer (Executor)**: Manages code execution in Docker containers.

## Technologies

- Golang
- React + TypeScript
- Docker
- LocalStack
- SQLite
- Terraform
- Ansible
- Kubernetes (K3s)

## How to Run

The simplest way to run the project is using Docker Compose.

### Prerequisites

- Docker
- Docker Compose

### Steps

1. Clone the repository and start the services:

```bash
git clone https://github.com/luisfelix-93/lab-devops.git
cd lab-devops
docker-compose up --build
```

This will start the API, LocalStack, and create the necessary Docker network.
The application will be available at `http://localhost:5173` (frontend) and the API at `http://localhost:8080`.
