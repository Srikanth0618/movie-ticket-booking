export const ROLES = {
  USER: 'user',
  ADMIN: 'admin'
};

// Role based authorization middleware
export function authorizeRoles(...roles) {
    return (req, res, next) => {
        if (!req.user || !roles.includes(req.user.role)) {
            return res.status(403).json({
                success: false,
                message: `Role (${req.user?.role || 'none'}) is not allowed to access this resource`
            });
        }
        next();
    };
}
