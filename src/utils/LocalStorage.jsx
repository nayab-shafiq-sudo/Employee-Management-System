const employees = 
[
  {
    "id": 1,
    "name": "Ali Khan",
    "email": "ali@example.com",
    "password": "123",
    "taskCounts": {
        "active": 2,
        "newTask": 1,
        "completed": 3,
        "failed": 0,
        "inactive": 4 
    },
    "tasks": [
      {
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": true,
        "taskTitle": "Prepare Sales Report",
        "taskDescription": "Prepare and submit the monthly sales report.",
        "taskDate": "2000-07-01",
        "category": "Sales"
      },
      {
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false,
        "taskTitle": "Update CRM",
        "taskDescription": "Add new client information into CRM.",
        "taskDate": "2026-07-02",
        "category": "Sales"
      },
      {
        "active": false,
        "newTask": true,
        "completed": true,
        "failed": true,
        "taskTitle": "Client Meeting",
        "taskDescription": "Attend meeting with ABC client.",
        "taskDate": "2026-06-28",
        "category": "Meeting"
      },
      {
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false,
        "taskTitle": "Inventory Check",
        "taskDescription": "Verify warehouse inventory records.",
        "taskDate": "2026-06-26",
        "category": "Inventory"
      },
      {
        "active": false,
        "newTask": true,
        "completed": true,
        "failed": true,
        "taskTitle": "Follow-up Emails",
        "taskDescription": "Send follow-up emails to pending leads.",
        "taskDate": "2026-07-04",
        "category": "Communication"
      }
    ]
  },
  {
    "id": 2,
    "name": "Ahmed Raza",
    "email": "ahmed@example.com",
    "password": "123",
    "taskCounts": {
        "active": 1,
        "newTask": 0,
        "completed": 2,
        "failed": 4,
        "inactive": 3 
    },
    "tasks": [
      {
        "active": false,
        "newTask": true,
        "completed": true,
        "failed": false,
        "taskTitle": "Fix Login Bug",
        "taskDescription": "Resolve authentication issue.",
        "taskDate": "2026-07-01",
        "category": "Development"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false,
        "taskTitle": "Code Review",
        "taskDescription": "Review frontend pull requests.",
        "taskDate": "2026-07-02",
        "category": "Development"
      },
      {
        "active": true,
        "newTask": false,
        "completed": true,
        "failed": true,
        "taskTitle": "Database Backup",
        "taskDescription": "Take production database backup.",
        "taskDate": "2026-06-29",
        "category": "Database"
      },
      {
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false,
        "taskTitle": "API Testing",
        "taskDescription": "Test REST APIs with Postman.",
        "taskDate": "2026-06-27",
        "category": "Testing"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": true,
        "taskTitle": "Update Documentation",
        "taskDescription": "Update API documentation.",
        "taskDate": "2026-07-05",
        "category": "Documentation"
      }
    ]
  },
  {
    "id": 3,
    "name": "Sara Ahmed",
    "email": "sara@example.com",
    "password": "123",
    "taskCounts": {
        "active": 0,
        "newTask": 5,
        "completed": 3,
        "failed": 4,
        "inactive": 2 
    },
    "tasks": [
      {
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": true,
        "taskTitle": "Design Homepage",
        "taskDescription": "Create homepage UI in Figma.",
        "taskDate": "2026-07-01",
        "category": "Design"
      },
      {
        "active": true,
        "newTask": false,
        "completed": true,
        "failed": false,
        "taskTitle": "Logo Update",
        "taskDescription": "Revise company logo.",
        "taskDate": "2026-07-03",
        "category": "Branding"
      },
      {
        "active": false,
        "newTask": true,
        "completed": true,
        "failed": false,
        "taskTitle": "Banner Design",
        "taskDescription": "Design marketing banners.",
        "taskDate": "2026-06-30",
        "category": "Marketing"
      },
      {
        "active": false,
        "newTask": true,
        "completed": false,
        "failed": true,
        "taskTitle": "Landing Page",
        "taskDescription": "Complete landing page design.",
        "taskDate": "2026-06-25",
        "category": "UI/UX"
      },
      {
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true,
        "taskTitle": "Icon Pack",
        "taskDescription": "Create custom icon set.",
        "taskDate": "2026-07-06",
        "category": "Design"
      }
    ]
  },
  {
    "id": 4,
    "name": "Ayesha Malik",
    "email": "ayesha@example.com",
    "password": "123",
    "taskCounts": {
        "active": 5,
        "newTask": 4,
        "completed": 3,
        "failed": 2,
        "inactive": 1 
    },
    "tasks": [
      {
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": true,
        "taskTitle": "Schedule Interviews",
        "taskDescription": "Arrange interviews for developers.",
        "taskDate": "2026-07-01",
        "category": "HR"
      },
      {
        "active": true,
        "newTask": false,
        "completed": true,
        "failed": false,
        "taskTitle": "Attendance Update",
        "taskDescription": "Update attendance records.",
        "taskDate": "2026-07-02",
        "category": "HR"
      },
      {
        "active": true,
        "newTask": false,
        "completed": true,
        "failed": true,
        "taskTitle": "Payroll Review",
        "taskDescription": "Verify monthly payroll.",
        "taskDate": "2026-06-29",
        "category": "Finance"
      },
      {
        "active": false,
        "newTask": true,
        "completed": false,
        "failed": true,
        "taskTitle": "Policy Review",
        "taskDescription": "Review leave policy.",
        "taskDate": "2026-06-24",
        "category": "Administration"
      },
      {
        "active": false,
        "newTask": true,
        "completed": true,
        "failed": false,
        "taskTitle": "Training Session",
        "taskDescription": "Conduct onboarding session.",
        "taskDate": "2026-07-04",
        "category": "Training"
      }
    ]
  },
  {
    "id": 5,
    "name": "Usman Ali",
    "email": "usman@example.com",
    "password": "123",
    "taskCounts": {
        "active": 3,
        "newTask": 5,
        "completed": 9,
        "failed": 0,
        "inactive": 2 
    },
    "tasks": [
      {
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false,
        "taskTitle": "Server Monitoring",
        "taskDescription": "Monitor server uptime.",
        "taskDate": "2026-07-01",
        "category": "IT Support"
      },
      {
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": true,
        "taskTitle": "Security Scan",
        "taskDescription": "Run system security scan.",
        "taskDate": "2026-07-02",
        "category": "Security"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": true,
        "taskTitle": "Software Update",
        "taskDescription": "Install latest patches.",
        "taskDate": "2026-06-28",
        "category": "Maintenance"
      },
      {
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": true,
        "taskTitle": "Network Testing",
        "taskDescription": "Check office network connectivity.",
        "taskDate": "2026-06-26",
        "category": "Networking"
      },
      {
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false,
        "taskTitle": "System Cleanup",
        "taskDescription": "Remove temporary files.",
        "taskDate": "2026-07-05",
        "category": "Maintenance"
      }
    ]
  }
]

const admin = [
    {
    "id": 100,
    "name": "Admin",
    "email": "admin@example.com",
    "password": "123"
  }
]


export const setLocalStoragee = () => {
    localStorage.setItem('employee',JSON.stringify(employees))
    localStorage.setItem('admin',JSON.stringify(admin))
}

export const getLocalStrogee = () => {
    const employee = JSON.parse(localStorage.getItem('employee'))
    const admin = JSON.parse(localStorage.getItem('admin'))
    // console.log(employee);
    // console.log(admin)

  return {employee, admin}

}