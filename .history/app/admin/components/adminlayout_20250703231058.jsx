  
  
  
  return (
    <div className="flex relative">
      <div className="hidden md:block">
        <Sidebar />
      </div>

      {/* Mobile Sidebar */}
      <div
        ref={sidebarRef}
        className={`fixed top-0 left-0 z-50 h-full w-[230px] bg-white shadow transition-transform duration-400 ease-in-out md:hidden ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <Sidebar />
      </div>

      {/* Main Content */}
      <section className="flex-1 flex flex-col min-h-screen overflow-hidden ">
        <Header toggleSidebar={toggleSidebar} />
        <section className="flex-1 pt-14 p-4 bg-gray-100">{children}</section>
      </section>
    </div>
  );
}
