const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000/api";

export async function getProfile() {
    try {
        const res = await fetch(`${API_URL}/profile/`, { next: { revalidate: 60 } });
        if (!res.ok) return null;
        return res.json();
    } catch {
        return null;
    }
}


export async function getServices() {
  try {
    const res = await fetch(`${API_URL}/services/`, { next: { revalidate: 60 } });
    if (!res.ok) return [];
    return res.json();
  } catch {
    return [];
  }
}


export async function getProjects() {
    try {
        const res = await fetch(`${API_URL}/projects/`, { next: { revalidate: 60 } });
        if (!res.ok) return [];
        return res.json();
    } catch {
        return [];
    }
}


export async function getProjectBySlug(slug) {
    try {
        const res = await fetch(`${API_URL}/projects/${slug}/`, { next: { revalidate: 60 } });
        if (!res.ok) return null;
        return res.json();
    } catch {
        return null;
    }
}


export async function getBlogs() {
    try {
        const res = await fetch(`${API_URL}/blogs/`, { next: { revalidate: 60 } });
        if (!res.ok) return [];
        return res.json();
    } catch {
        return [];
    }
}


export async function getBlogBySlug(slug) {
    try {
        const res = await fetch(`${API_URL}/blogs/${slug}/`, { next: { revalidate: 60 } });
        if (!res.ok) return null;
        return res.json();
    } catch {
        return null;
    }
}