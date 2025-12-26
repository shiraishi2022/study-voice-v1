"use client";
import { v4 as uuidv4 } from "uuid";
export type Identity = { id: string; name: string };

function randomName() {
  const a = ["Study", "Focus", "Math", "Eng", "Sci", "Code", "Zen", "Note", "Geo", "AI"];
  const b = ["Cat", "Fox", "Owl", "Bear", "Panda", "Wolf", "Koala", "Crow", "Tiger", "Lynx"];
  return `${a[Math.floor(Math.random()*a.length)]}${b[Math.floor(Math.random()*b.length)]}${Math.floor(Math.random()*900+100)}`;
}

export function loadIdentity(): Identity {
  const key = "study_identity_v3";
  const raw = localStorage.getItem(key);
  if (raw) return JSON.parse(raw) as Identity;
  const obj = { id: uuidv4(), name: randomName() };
  localStorage.setItem(key, JSON.stringify(obj));
  return obj;
}
