# AutoMarket DevOps Pipeline: Complete Project Report

This document outlines the complete architectural flow, the tools used, the code written, and the step-by-step rationale for deploying the AutoMarket MERN stack application to AWS using modern DevOps practices.

---

## 1. The Starting Point
We began with a completed **MERN stack application** (MongoDB, Express, React, Node.js). While it worked perfectly on a local machine, deploying it manually to the internet involves error-prone steps: installing Node, setting up MongoDB, configuring ports, and hoping the server environment perfectly matches the local laptop. 

Our goal was to automate this entire process using modern DevOps practices so that deploying the app is reliable, secure, and repeatable.

---

## 2. Step 1: Containerization (Docker)
**What we used:** Docker and Docker Compose.
**Why we used it:** Docker solves the "it works on my machine" problem. It packages the application and everything it needs to run (like Node.js and MongoDB) into isolated, standardized containers.

### The Backend Dockerfile
We used the `node:22-alpine` image because it is lightweight and meets the Node.js version requirements.
```dockerfile
FROM node:22-alpine
WORKDIR /usr/src/app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 5000
CMD ["npm", "start"]
```

### The Frontend Dockerfile & Nginx (Multi-stage build)
We told Docker to compile the React code using Node.js. But a Node.js server isn't the best way to serve static React files in production, so we took those compiled files and put them into an **Nginx** container. Nginx is an incredibly fast, industry-standard web server.

### Docker Compose
We created a `docker-compose.yml` file to link the Frontend, Backend, and a fresh MongoDB database together so they can talk to each other securely. 
*Note how we mapped port `80:80` for the frontend, but purposefully **did not** expose port 27017 for MongoDB to keep the database hidden from the internet.*

```yaml
services:
  mongo:
    image: mongo:latest
    volumes:
      - mongo_data:/data/db
  backend:
    build: ./backend
    environment:
      - MONGODB_URI=mongodb://mongo:27017/car-retail
    depends_on:
      - mongo
  frontend:
    build: 
      context: ./frontend
      args:
        - VITE_API_URL=/api
        - VITE_SOCKET_URL=/
    ports:
      - "80:80"
```

---

## 3. Step 2: The Reverse Proxy Architecture (Nginx)
**What we used:** Nginx.
**Why we used it:** Security and simplicity. We only want to open one single port to the public internet (Port 80 for HTTP). We do *not* want the public to have direct access to the database (Port 27017) or the Express API (Port 5000).

**How we used it:** 
We configured Nginx to sit at the front door on Port 80. 
- If a user asks for a web page, Nginx hands them the React files. 
- If the React app sends a request to `/api/cars` or tries to open a Socket.IO connection, Nginx intelligently acts as a **Reverse Proxy**—it securely forwards that request to the hidden Backend container on Port 5000, gets the response, and sends it back to the user.

*Snippet from `frontend/nginx.conf`*:
```nginx
    # Proxy /api requests to the backend container
    location /api/ {
        proxy_pass http://backend:5000/api/;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
```

---

## 4. Step 3: Infrastructure as Code (Terraform)
**What we used:** HashiCorp Terraform.
**Why we used it:** Manually clicking through the AWS console to create a server and configure firewalls is slow and hard to document. Terraform allows us to write our infrastructure as code. If the server ever crashes, we can recreate the exact same server in seconds.

### The Configuration (`main.tf`)
We wrote a `main.tf` file that asked AWS for two things:
1. A **Security Group** (Firewall) that only allows incoming traffic on Port 80 (HTTP) and Port 22 (SSH).
2. An **EC2 Instance** (a virtual server) running Ubuntu, attached to that Security Group and protected by the private key.

```hcl
resource "aws_security_group" "automarket_sg" {
  name        = "automarket_sg"
  
  # Allow SSH (Port 22) and HTTP (Port 80)
  ingress {
    from_port   = 80
    to_port     = 80
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }
}

resource "aws_instance" "automarket_ec2" {
  ami           = data.aws_ami.ubuntu.id
  instance_type = "t3.micro"
  key_name      = "AutoMarket"
  vpc_security_group_ids = [aws_security_group.automarket_sg.id]
}
```
**The Commands:**
We executed `terraform init`, `terraform plan`, and finally `terraform apply` to automatically provision the server.

---

## 5. Step 4: Configuration Management (Ansible)
**What we used:** Red Hat Ansible.
**Why we used it:** Now we had an empty Ubuntu server. We needed to install Docker, pull the code from GitHub, and start the app. Typing these commands manually over SSH isn't automated. Ansible automates server setup.

### The Playbook (`playbook.yml`)
We wrote an Ansible `playbook.yml` (a literal to-do list for the server) and an `inventory.ini` (which told Ansible the server's new IP address). 
When we ran `ansible-playbook -i inventory.ini playbook.yml`, Ansible automatically connected to the EC2 instance over SSH and:
1. Updated the Ubuntu package manager.
2. Installed Docker and Docker Compose.
3. Cloned the AutoMarket repository from GitHub.
4. Copied over the production `.env` and Docker configuration files.
5. Ran `docker compose up --build -d` to build the images and launch the containers in the background.

```yaml
    - name: Install Docker
      apt:
        name:
          - docker-ce
          - docker-ce-cli
          - containerd.io
          - docker-compose-plugin
        state: present

    - name: Start Docker Compose stack
      command: docker compose up --build -d
      args:
        chdir: "/opt/automarket"
```

---

## 6. The Final Result
By chaining all these tools together, we built a highly professional CI/CD-style pipeline:
**GitHub -> Terraform (Creates Server) -> Ansible (Configures Server) -> Docker (Runs App)**

### Security Best Practices Implemented:
1. **Principle of Least Privilege:** The AWS Security group only opens ports 22 and 80. The backend (5000) and database (27017) ports are strictly blocked from the public internet.
2. **Secrets Management:** The `.env` file containing the JWT token secret and the `AutoMarket.pem` AWS key were explicitly added to `.gitignore`. Secrets were never pushed to GitHub.
3. **Reproducibility:** If the EC2 instance is ever destroyed, we can completely rebuild the entire production environment in about 3 minutes just by running `terraform apply` followed by `ansible-playbook`.
