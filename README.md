# 🥑 PantryPulse – Smart Pantry & Grocery Management System

**PantryPulse** is a smart pantry and grocery management web application designed to help users organize their groceries, monitor food expiry dates, manage shopping lists, and discover food suggestions using available pantry ingredients.

The application aims to reduce household food waste by helping users keep track of their stored groceries and make better use of the food they already have.

🌐 **Live Demo:** https://pantrypulse-n3ey.onrender.com/pantry

---

## 📌 Project Overview

Managing groceries and remembering food expiry dates can be challenging. Items often get forgotten in the pantry and expire before they are used.

PantryPulse addresses this problem by providing a centralized platform where users can manage their pantry inventory, receive expiry notifications, maintain shopping lists, and explore food suggestions.

The application combines backend functionality, database management, user authentication, and external API integration to provide a practical grocery management experience.

---

## ✨ Key Features

### 1. User Authentication
- Secure user registration and login.
- User-specific pantry and shopping list management.
- Authentication using Passport.js and Passport Local Mongoose.
- Session-based authentication.

### 2. Smart Pantry Management
- Add, view, update, and delete grocery items.
- Maintain grocery details such as food name, category, brand, quantity, and purchase date.
- Track food expiry dates.
- Calculate remaining days before an item expires.
- View pantry inventory in an organized interface.

### 3. Expiry Tracking & Notifications
- Monitor upcoming and expired grocery items.
- Identify items expiring today, tomorrow, or within the next few days.
- Display expiry alerts to help users prioritize food consumption.
- Sequential popup notifications.
- Optional sound notifications with persistent user preferences.

### 4. Shopping List Management
- Add grocery items to a separate shopping list.
- Maintain item quantities.
- View and manage shopping requirements.
- Keep grocery planning organized.

### 5. Food Suggestions & Recipe Discovery
- Get food and recipe suggestions.
- Explore recipes using available pantry ingredients.
- Discover healthy breakfast, high-protein, and low-calorie recipe options.
- Integrate external food and recipe APIs.

### 6. Responsive User Interface
- Responsive layouts for mobile, tablet, and desktop devices.
- Bootstrap-based interface.
- Consistent design and navigation.
- Interactive components and notifications.

---

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| Node.js | Backend JavaScript runtime |
| Express.js | Server-side framework and routing |
| MongoDB | Database |
| Mongoose | MongoDB object data modeling |
| EJS | Dynamic server-side rendering |
| Bootstrap | Responsive UI design |
| JavaScript | Application functionality |
| HTML5 | Web page structure |
| CSS3 | Styling and responsive layouts |
| Passport.js | User authentication |
| Passport Local Mongoose | Local authentication integration |
| USDA FoodData Central API | Food and nutritional information |
| Spoonacular API | Recipe discovery and food suggestions |
| Howler.js | Sound notification functionality |
| Render | Application deployment |

---

## 🏗️ Application Modules

PantryPulse is organized around the following major modules:

- **Authentication Module:** Handles user registration, login, logout, and session management.
- **Pantry Module:** Manages grocery inventory and expiry information.
- **Shopping List Module:** Handles grocery shopping requirements.
- **Notification Module:** Generates expiry alerts and manages sound notification preferences.
- **Food Suggestions Module:** Integrates external APIs to provide food and recipe-related information.


## ⚙️ Installation & Setup

### Prerequisites

Make sure you have the following installed:

- Node.js
- MongoDB
- Git
- A code editor such as Visual Studio Code


### 1. Navigate to the Project Directory

```bash
cd PantryPulse
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the root directory and configure the required environment variables.

```env
MONGODB_URI=your_mongodb_connection_string

SESSION_SECRET=your_session_secret

FOOD_API=your_usda_api_key

SPOONACULAR_API=your_spoonacular_api_key
```

Make sure the variable names match those used in your application configuration.

### 4. Start the Application

```bash
npm start
```


🔑 API Integrations

### USDA FoodData Central API

Used to retrieve food-related information and nutritional data.

### Spoonacular API

Used to support recipe discovery and food suggestion functionality.

Both integrations help provide additional food-related information beyond basic pantry inventory management.


🚀 Deployment

PantryPulse is deployed using **Render** and is accessible through the following link:

**Live Application:** https://pantrypulse-n3ey.onrender.com/pantry

🎯 Project Objectives

- Reduce household food waste through better expiry tracking.
- Simplify grocery and pantry management.
- Help users organize their shopping requirements.
- Encourage smarter food consumption.
- Provide useful food and recipe suggestions through API integration.

---

## 🔮 Future Enhancements

Potential improvements for future versions include:

- Barcode-based grocery item entry.
- Advanced nutritional tracking.
- Personalized recipe recommendations.
- Grocery consumption analytics.
- Enhanced inventory insights.
- Additional notification and reminder options.

---

## 👩‍💻 Developer

**Anuradha Barman**

B.Tech – Computer Science and Engineering

Interested in Backend Development, Software Engineering, and Building Practical Web Applications.

---

⭐ If you find PantryPulse interesting, consider starring the repository!
