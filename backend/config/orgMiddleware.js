/**
 * Enforces Multi-Tenant Isolation
 * Ensures the user is accessing resources within their own organization.
 */
export const requireOrganization = (req, res, next) => {
    // 1. Super Admins can access everything
    if (req.user.roleSlug === 'super-admin') {
        return next();
    }

    // 2. Check if user belongs to an organization
    if (!req.user.organizationId) {
        return res.status(403).json({ message: 'User does not belong to an organization' });
    }

    // 3. Inject Org ID into request body/query for controllers to use
    // This forces all subsequent DB queries to be scoped to this Org ID
    req.orgId = req.user.organizationId;
    
    // Optional: If the route has :orgId param, verify it matches
    if (req.params.orgId && req.params.orgId !== req.user.organizationId) {
        return res.status(403).json({ message: 'Access denied: Cross-organization access attempt' });
    }

    next();
};