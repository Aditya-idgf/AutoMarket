# AutoMarket

AutoMarket is a full-stack MERN (MongoDB, Express, React, Node.js) application for buying and selling cars, featuring real-time messaging, user authentication, and a responsive modern UI.

## Architecture & DevOps

The application is fully containerized and deployable to AWS via Infrastructure as Code (IaC) and Configuration Management.

### Architecture Diagram
```text
      Internet
         |
         v
    AWS EC2 Instance (Ubuntu 22.04)
         |
    Docker Compose
         |
    +----+----+
    |         |
 Frontend   Backend ---> MongoDB (Docker Volume)
 (Nginx)    (Express)
```
- **Frontend Container**: Uses Nginx to serve the compiled React static files on port 80. It also acts as a reverse proxy, routing `/api/` and `/socket.io/` requests to the Backend container.
- **Backend Container**: Runs the Node.js Express API and Socket.IO server on port 5000 (internal Docker network).
- **MongoDB Container**: Runs MongoDB with persistent data stored in a Docker volume `mongo_data`.

### Technologies Used
- **Frontend**: React, Vite, React Router, Socket.io-client
- **Backend**: Node.js, Express, Mongoose, Socket.io, JWT
- **DevOps**: Docker, Docker Compose, Terraform, Ansible, AWS EC2, Nginx

---

## Local Development Instructions

### Running the stack locally via Docker
1. Clone the repository.
2. Create a `.env` file from the example:
   ```bash
   cp .env.example .env
   ```
3. Run Docker Compose:
   ```bash
   docker compose up --build
   ```
4. Access the application at `http://localhost`.

### Database Seeding
To populate the database with demo users and cars:
```bash
docker compose exec backend npm run seed
```
This will create test users (e.g., `user1@example.com` / `User@123`) and an admin account.

---

## AWS Deployment Instructions

The deployment process is fully automated using Terraform and Ansible.

### Prerequisites
- AWS CLI configured with your credentials.
- An AWS EC2 Key Pair named `AutoMarket` downloaded to your local machine (e.g., `~/.ssh/AutoMarket.pem`).
- Terraform installed.
- Ansible installed.

### 1. Provision Infrastructure with Terraform
Navigate to the `terraform/` directory:
```bash
cd terraform
terraform init
terraform plan
terraform apply
```
*Terraform will output the Public IP of the new EC2 instance.*

### 2. Configure Ansible
Navigate to the `ansible/` directory and update the `inventory.ini` file with the EC2 Public IP:
```ini
[webservers]
<YOUR_EC2_PUBLIC_IP> ansible_user=ubuntu ansible_ssh_private_key_file=~/.ssh/AutoMarket.pem ansible_ssh_common_args='-o StrictHostKeyChecking=no'
```

### 3. Deploy with Ansible
Run the playbook to configure the server and launch the Docker containers:
```bash
ansible-playbook -i inventory.ini playbook.yml
```

Once the playbook finishes, your application will be live at `http://<YOUR_EC2_PUBLIC_IP>`.

---

## Environment Variables
- `PORT`: Backend port (default 5000).
- `MONGODB_URI`: Connection string (e.g., `mongodb://mongo:27017/car-retail`).
- `JWT_SECRET`: Secret key for signing tokens.
- `JWT_EXPIRE`: Token expiration (e.g., `30d`).
- `VITE_API_URL`: Frontend API URL (default `/api` for Docker deployments).
- `VITE_SOCKET_URL`: Frontend Socket.IO URL (default `/` for Docker deployments).

---

## Security Considerations
- The `.env` file containing secrets is **never** committed to version control.
- The `AutoMarket.pem` private key is explicitly ignored in `.gitignore`.
- Terraform state files containing potential infrastructure secrets are excluded from version control.
- MongoDB and the Backend API are intentionally *not* exposed to the public internet on the host machine. They communicate securely over the internal Docker network. Only port 80 (Nginx) is exposed.
- Nginx strictly routes backend API calls and WebSocket connections, preventing direct backend server access.
