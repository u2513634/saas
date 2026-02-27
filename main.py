
from fastapi import FastAPI, HTTPException, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import uuid
import time

app = FastAPI(title="CloudGuard Backend API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

class DeviceBase(BaseModel):
    name: str
    ipAddress: str
    type: str
    vendor: str
    model: str
    category: str
    managedState: str = "Pending"
    healthStatus: str = "Clear"
    interfaces: int = 0
    discoveredTime: str = "Just now"
    contactName: Optional[str] = None
    department: Optional[str] = None
    lastModifiedBy: Optional[str] = None

class Device(DeviceBase):
    id: str

class AuthRequest(BaseModel):
    email: str
    password: str

db_devices = [
    { 
        "id": "d501", "name": "OPM-Unknown1", "ipAddress": "10.5.5.1", "type": "Server", 
        "vendor": "Unknown", "model": "Unknown", "category": "Unknown", 
        "managedState": "Approved", "healthStatus": "UnManaged", "interfaces": 0, 
        "discoveredTime": "195 days ago", "lastModifiedBy": "Admin User" 
    },
    { 
        "id": "d502", "name": "OPM-RAID2", "ipAddress": "10.5.5.10", "type": "Server", 
        "vendor": "NetApp", "model": "E2X00", "category": "RAID", 
        "managedState": "Approved", "healthStatus": "Critical", "interfaces": 0, 
        "discoveredTime": "1 year ago", "lastModifiedBy": "Admin User" 
    }
]

def simulate_discovery(task_name: str):
    time.sleep(5) 
    new_id = str(uuid.uuid4())[:8]
    db_devices.append({
        "id": new_id, "name": f"DISCOVERED-{new_id}", "ipAddress": "192.168.1.50", "type": "Switch", "vendor": "Cisco", "model": "Catalyst", "category": "Network", "managedState": "Pending", "healthStatus": "Clear", "interfaces": 24, "discoveredTime": "Just now"
    })

@app.get("/devices", response_model=List[Device])
async def get_devices(): return db_devices

@app.patch("/devices/{device_id}")
async def update_device_state(device_id: str, update: dict):
    for device in db_devices:
        if device["id"] == device_id:
            device.update(update)
            return device
    raise HTTPException(status_code=404, detail="Device not found")

@app.post("/discovery/run")
async def run_discovery(background_tasks: BackgroundTasks, config: dict):
    task_name = config.get("name", "Unnamed Task")
    background_tasks.add_task(simulate_discovery, task_name)
    return {"message": "Discovery task initiated", "task": task_name}

@app.post("/auth/login")
async def login(auth: AuthRequest):
    if auth.email == "admin@cloudguard.io" and auth.password == "password123":
        return {"id": "1", "name": "Admin User", "email": auth.email, "role": "Admin", "token": "mock-token"}
    raise HTTPException(status_code=401, detail="Invalid credentials")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
