import sys
import requests

from typing import Annotated
from fastapi import FastAPI, Depends, Cookie
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from routers import users, wishlist, collection, items, files
from env import LOCAL_IP, DEPLOY_URL

app = FastAPI()

origins = [
    LOCAL_IP, 
    "http://localhost:5173",
    DEPLOY_URL
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

app.include_router(users.router)
app.include_router(wishlist.router)
app.include_router(collection.router)
app.include_router(items.router)
app.include_router(files.router)

