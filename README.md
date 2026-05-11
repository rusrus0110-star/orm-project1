# Sequelize ORM Project

Simple Node.js project using Express, Sequelize, and MySQL.

## Technologies

- Node.js
- Express
- Sequelize
- Sequelize CLI
- MySQL
- dotenv
- nodemon

## Installation

Clone the repository:

```bash
git clone https://github.com/YOUR_USERNAME/orm-project1.git

```

API Endpoints
GET /

Checks if the server is running.

GET /apps

Returns all apps from the database.

POST /apps

Creates a new app.

Example request body:

{
"name": "Telegram",
"size": 150
}
Project Structure
config/
config.js
db.js

migrations/
create-apps-table.js

models/
App.js

server.js
.env.example
.gitignore
package.json
