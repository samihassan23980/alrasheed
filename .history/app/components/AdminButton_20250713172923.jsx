useEffect(() => {
  const checkAdminStatus = async () => {
    if (user?.email) {
      const safeEmail = user.email.toLowerCase().trim();
      console.log("📧 User Email:", user.email);
      console.log("🔒 Safe Email:", safeEmail);

      const adminData = await getAdminByEmail(safeEmail);
      console.log("🔥 Admin Data:", adminData);

      if (adminData) {
        setIsAdmin(true);
      } else {
        setIsAdmin(false);
      }
    } else {
      setIsAdmin(false);
    }
  };

  checkAdminStatus();
}, [user]);
