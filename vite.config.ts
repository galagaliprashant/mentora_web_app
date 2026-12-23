import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        courses: resolve(__dirname, 'courses.html'),
        course: resolve(__dirname, 'course.html'),
        freeClass: resolve(__dirname, 'free-class.html'),
        login: resolve(__dirname, 'login.html'),
        studentCorner: resolve(__dirname, 'student-corner.html'),
        videos: resolve(__dirname, 'videos.html'),
        admin: resolve(__dirname, 'admin.html'),
        connect: resolve(__dirname, 'connect.html'),
        team: resolve(__dirname, 'team.html'),
        ifs2025: resolve(__dirname, 'ifs-2025-final-selection-list.html'),
        agriMitra: resolve(__dirname, 'agri-mitra.html'),
        currentAffairs: resolve(__dirname, 'current-affairs.html'),
        blogs: resolve(__dirname, 'blogs.html'),
      },
    },
  },
})
