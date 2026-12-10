import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "./AuthContext";
import supabase from "../api/supabase";

const [user, setUser] = useState(null);
const [loading, setLoading] = useState(true);
const navigate = useNavigate();

