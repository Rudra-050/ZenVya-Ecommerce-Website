// Authentication utility functions

export const registerUser = (userData) => {
  try {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    // Check if user already exists
    const userExists = users.find(user => user.email === userData.email);
    if (userExists) {
      return { success: false, message: 'User already exists' };
    }
    
    // Add new user
    const newUser = {
      id: Date.now().toString(),
      name: userData.name,
      email: userData.email,
      password: userData.password, // In production, this should be hashed
      createdAt: new Date().toISOString()
    };
    
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    return { success: true, message: 'Registration successful' };
  } catch (error) {
    return { success: false, message: 'Registration failed' };
  }
};

export const loginUser = (email, password) => {
  try {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.email === email && u.password === password);
    
    if (!user) {
      return { success: false, message: 'Invalid email or password' };
    }
    
    // Create session with 5-minute expiry
    const session = {
      userId: user.id,
      name: user.name,
      email: user.email,
      loginTime: Date.now(),
      expiryTime: Date.now() + (5 * 60 * 1000) // 5 minutes
    };
    
    localStorage.setItem('session', JSON.stringify(session));
    
    return { success: true, user: { id: user.id, name: user.name, email: user.email } };
  } catch (error) {
    return { success: false, message: 'Login failed' };
  }
};

export const logout = () => {
  localStorage.removeItem('session');
};

export const getSession = () => {
  try {
    const session = JSON.parse(localStorage.getItem('session'));
    
    if (!session) return null;
    
    // Check if session has expired
    if (Date.now() > session.expiryTime) {
      logout();
      return null;
    }
    
    return session;
  } catch (error) {
    return null;
  }
};

export const isAuthenticated = () => {
  const session = getSession();
  return session !== null;
};

export const updateUserProfile = (updatedData) => {
  try {
    const session = getSession();
    if (!session) return { success: false, message: 'Not authenticated' };
    
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const userIndex = users.findIndex(u => u.id === session.userId);
    
    if (userIndex === -1) {
      return { success: false, message: 'User not found' };
    }
    
    // Update user data
    users[userIndex] = {
      ...users[userIndex],
      name: updatedData.name || users[userIndex].name,
      email: updatedData.email || users[userIndex].email,
      password: updatedData.password || users[userIndex].password
    };
    
    localStorage.setItem('users', JSON.stringify(users));
    
    // Update session
    const updatedSession = {
      ...session,
      name: updatedData.name || session.name,
      email: updatedData.email || session.email
    };
    localStorage.setItem('session', JSON.stringify(updatedSession));
    
    return { success: true, message: 'Profile updated successfully' };
  } catch (error) {
    return { success: false, message: 'Update failed' };
  }
};

export const getRemainingTime = () => {
  const session = getSession();
  if (!session) return 0;
  
  const remaining = session.expiryTime - Date.now();
  return Math.max(0, Math.floor(remaining / 1000)); // Return seconds
};
