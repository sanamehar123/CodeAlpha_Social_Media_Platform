const express = require('express');
const app = express();
app.use(express.json());

// Simulation Database in Memory (In production, replace with Mongoose/Sequelize models)
let users = [
    { id: "sana112", name: "Sana Mehar", headline: "Full Stack Engineering Intern", followers: [], following: ["corp_node"] },
    { id: "corp_node", name: "Corporate Engineering Node", headline: "System Professional Matrix Cluster", followers: ["sana112"], following: [] },
    { id: "codealpha_comm", name: "CodeAlpha Community", headline: "Company • Tech Innovations", followers: [], following: [] }
];

let posts = [
    {
        id: "post_101",
        authorId: "corp_node",
        content: "Successfully implemented Advanced Domain Services (ADDS) and structural Group Policy Objects (GPOs).",
        mediaType: "text",
        mediaUrl: null,
        likes: ["sana112"], // Array tracks unique users who liked
        comments: [{ userId: "sana112", text: "Systems engineering alignment protocol looks completely sound." }],
        createdAt: new Date()
    }
];

// Current logged-in user context middleware simulator
const currentUserId = "sana112"; 

// ==========================================
// 🚀 1. POSTS & MEDIA API ENDPOINTS
// ==========================================

// Get all posts with dynamic user details and computational calculations
app.get('/api/posts', (req, res) => {
    const formattedPosts = posts.map(post => {
        const author = users.find(u => u.id === post.authorId);
        const currentUser = users.find(u => u.id === currentUserId);
        return {
            ...post,
            authorName: author ? author.name : "Anonymous Node",
            authorHeadline: author ? author.headline : "",
            isLikedByMe: post.likes.includes(currentUserId),
            isFollowingAuthor: currentUser ? currentUser.following.includes(post.authorId) : false
        };
    });
    res.json(formattedPosts);
});

// Create Post with Extended Media Type Matrix (Image/Video/Doc handling blueprint)
app.post('/api/posts', (req, res) => {
    const { content, mediaType, mediaUrl } = req.body;
    if (!content && !mediaUrl) {
        return res.status(400).json({ success: false, error: "Empty post matrix cannot be initialized." });
    }

    const newPost = {
        id: "post_" + Date.now(),
        authorId: currentUserId,
        content: content,
        mediaType: mediaType || 'text', // 'text', 'image', 'video', 'document'
        mediaUrl: mediaUrl || null,
        likes: [],
        comments: [],
        createdAt: new Date()
    };

    posts.unshift(newPost); // Newest posts on top
    res.status(201).json({ success: true, post: newPost });
});

// ==========================================
// 👍 2. TOGGLE LIKE API (PREVENTS DUPLICATE LIKES)
// ==========================================
app.post('/api/posts/:id/like', (req, res) => {
    const postId = req.params.id;
    const post = posts.find(p => p.id === postId);
    
    if (!post) return res.status(404).json({ success: false, error: "Post structural framework not found." });

    const userIndex = post.likes.indexOf(currentUserId);
    if (userIndex === -1) {
        post.likes.push(currentUserId); // Like added
    } else {
        post.likes.splice(userIndex, 1); // Unlike handled automatically (Toggle functionality)
    }

    res.json({ success: true, likesCount: post.likes.length, isLiked: userIndex === -1 });
});

// ==========================================
// 💬 3. COMMENTS AGGREGATION PIPELINE
// ==========================================
app.post('/api/posts/:id/comment', (req, res) => {
    const postId = req.params.id;
    const { text } = req.body;
    const post = posts.find(p => p.id === postId);

    if (!post) return res.status(404).json({ success: false, error: "Target node array offline." });
    if (!text || text.trim() === "") return res.status(400).json({ success: false, error: "Comment text empty." });

    post.comments.push({
        userId: currentUserId,
        text: text.trim()
    });

    res.json({ success: true });
});

// ==========================================
// ➕ 4. NETWORK FOLLOW / CONNECT SYSTEM API
// ==========================================
app.post('/api/users/:targetId/follow', (req, res) => {
    const targetId = req.params.targetId;
    const currentUser = users.find(u => u.id === currentUserId);
    const targetUser = users.find(u => u.id === targetId);

    if (!currentUser || !targetUser) return res.status(404).json({ success: false, error: "Network profile execution aborted." });

    const followIndex = currentUser.following.indexOf(targetId);
    let isFollowingNow = false;

    if (followIndex === -1) {
        // Follow operation
        currentUser.following.push(targetId);
        if (!targetUser.followers.includes(currentUserId)) targetUser.followers.push(currentUserId);
        isFollowingNow = true;
    } else {
        // Unfollow operation / Disconnect
        currentUser.following.splice(followIndex, 1);
        const followerIndex = targetUser.followers.indexOf(currentUserId);
        if (followerIndex !== -1) targetUser.followers.splice(followerIndex, 1);
        isFollowingNow = false;
    }

    res.json({ success: true, isFollowing: isFollowingNow });
});

// Port Execution Listener
app.listen(3000, () => console.log('Enterprise Full-Stack Social API running on port 3000'));