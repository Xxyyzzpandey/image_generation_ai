# Child Face AI Illustrator

A small end-to-end prototype that allows users to upload a child’s photo and generates a **stylized illustrated version of the face**, seamlessly inserted into a provided illustration. Built with **Next.js, Tailwind CSS, and StableHorde (Stable Diffusion)** for AI personalization.

---

##  Demo

- Upload a child photo
- Wait for AI to generate a cartoon-style illustration
- View the final personalized illustration

##  Project Structure

child-face-ai-illustrator/
│
├─ app/ # Next.js frontend
│ ├─ page.tsx
│ └─ api/
│    ├─ generate/route.ts # Submit child photo to StableHorde
│    └─ status/route.ts # Poll job status


[User Browser]
   |
   v
[Next.js Frontend] -- Uploads Child Photo --> [Backend API (/api/generate)]
    | |
|<---------------- Job ID ----------------------|
     |
     v
[Polling API (/api/status)] -----> [StableHorde / Stable Diffusion Model]
     |
     v
[Generated stylized illustration]
     |
     v
[Frontend displays result]



**Notes:**
- Async job submission avoids backend timeout
- Polling handles queue-based Free-tier StableHorde
- Image URL returned directly, no base64 conversion needed

---

## Technologies Used

- **Frontend:** Next.js, React, Tailwind CSS  
- **Backend:** Node.js API routes  
- **AI Model:** StableHorde (community-powered, uses Stable Diffusion / SDXL)  
- **Deployment:** Can be deployed on Vercel / AWS / any preferred cloud

---

## How It Works

1. User uploads a child’s photo
2. Frontend sends it to `/api/generate` (backend)
3. Backend submits the job to StableHorde API
4. Frontend polls `/api/status` for job completion
5. Once finished, the AI-generated stylized face is inserted into the provided illustration
6. Result is displayed to the user

---

## Model Choice

- **StableHorde / Stable Diffusion** chosen because:
  - Free-tier, community-powered AI
  - Supports image-to-image generation
  - Allows stylized illustration for child-friendly outputs
  - Easy integration with async API submission

---

##  Limitations

- Free-tier API may have **long queue times**
- Face placement may not be perfectly aligned in some backgrounds
- Style control depends on prompt quality
- Complex or low-quality input photos may fail to detect face properly

---

## Improvements for v2

- Automatic face detection and cropping
- Multiple style options: Pixar, Disney, anime, cartoon
- Progress bar showing queue position
- Support multiple background illustrations and drag-drop positioning
- Retry mechanism for failed jobs
- Add real-time preview while AI is generating




