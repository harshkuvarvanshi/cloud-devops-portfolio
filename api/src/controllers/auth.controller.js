export const login = async (req, res) => {
    const { email, password } = req.body || {};

    const expectedEmail = process.env.ADMIN_EMAIL || "admin@example.com";
    const expectedPassword = process.env.ADMIN_PASSWORD || "admin123";
    const adminName = process.env.ADMIN_NAME || "Admin";

    if (email === expectedEmail && password === expectedPassword) {
        return res.status(200).json({
            success: true,
            token: `jwt-devops-admin-session-token-${Date.now()}`,
            user: {
                name: adminName,
                email: expectedEmail,
                role: "Administrator",
                avatar: adminName.charAt(0).toUpperCase() || "A"
            }
        });
    }

    return res.status(401).json({
        success: false,
        message: "Invalid email or password"
    });
};
