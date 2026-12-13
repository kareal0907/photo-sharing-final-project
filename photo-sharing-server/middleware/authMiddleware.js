function authMiddleware(request, response, next) {
  if (!request.session || !request.session.userId) {
    return response.status(401).json({
      message: "User is not logged in",
    });
  }

  next();
}

module.exports = authMiddleware;