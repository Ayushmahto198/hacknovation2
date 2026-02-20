# API Documentation

Base URL: `http://localhost:5000/api`

## Auth

### POST `/auth/login`
Login as Super Admin or Hospital Admin.

**Body**
```json
{
  "email": "admin@hospital.com",
  "password": "StrongPass123"
}
```

**Response**
```json
{
  "token": "<jwt>",
  "user": {
    "id": "...",
    "name": "Hospital Admin",
    "email": "admin@hospital.com",
    "role": "admin",
    "hospitalId": "..."
  }
}
```

### POST `/auth/super-admin/seed`
Create the first super admin (disabled if `ALLOW_SUPER_ADMIN_CREATE=false`).

**Body**
```json
{
  "name": "System Owner",
  "email": "owner@example.com",
  "password": "StrongPass123",
  "secret": "<SUPER_ADMIN_SEED_SECRET>"
}
```

### GET `/auth/me`
Return the current user (requires Bearer token).

---

## Hospitals (Super Admin Only)

### GET `/hospitals`
List hospitals.

### POST `/hospitals`
Create hospital + admin account.

**Body**
```json
{
  "name": "City Hospital",
  "address": "123 Main St",
  "helplineNumber": "+1 555-0101",
  "admin": {
    "name": "Dr. Admin",
    "email": "admin@cityhospital.com",
    "password": "StrongPass123"
  }
}
```

### GET `/hospitals/:id`
Fetch hospital + admin details.

### PUT `/hospitals/:id`
Update hospital metadata.

### PUT `/hospitals/:id/admin`
Update hospital admin user.

### DELETE `/hospitals/:id`
Delete hospital and all related data.

---

## Patients (Admin or Super Admin)

### GET `/patients`
List patients. Filters:
- `hospitalId` (super admin only)
- `q` (name search)
- `bloodGroup`
- `gender`

### POST `/patients`
Create patient (admin auto-scoped to their hospital).

**Body**
```json
{
  "hospitalId": "<required for super admin>",
  "name": "John Doe",
  "age": 45,
  "gender": "Male",
  "bloodGroup": "O+",
  "bloodPressureHistory": [{ "systolic": 120, "diastolic": 80, "note": "Stable" }],
  "sugarLevel": { "status": "Normal", "lastReading": 98 },
  "allergies": ["Penicillin"],
  "diseases": ["Hypertension"],
  "medications": ["Amlodipine"],
  "emergencyContacts": [
    { "name": "Jane Doe", "relation": "Spouse", "phone": "+1 555-0111" }
  ]
}
```

### GET `/patients/:id`
Get a patient by id.

### PUT `/patients/:id`
Update patient fields.

### DELETE `/patients/:id`
Delete patient.

### POST `/patients/:id/reports`
Upload PDF/Image reports.

- multipart/form-data
- field: `reports`

### POST `/patients/:id/blood-pressure`
Add a blood pressure entry.

**Body**
```json
{ "systolic": 122, "diastolic": 82, "note": "Evening" }
```

### POST `/patients/:id/qr/refresh`
Regenerate QR code image.

---

## Public Emergency Access

### GET `/public/patients/:publicId`
Public patient profile for emergency QR access.

