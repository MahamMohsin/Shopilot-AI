const AppFooter = () => {
  return (
    <footer className="bg-card/80 backdrop-blur border-t border-border py-6 text-center mt-8">
      <div className="container mx-auto px-4">
        <p className="text-xs sm:text-sm text-muted-foreground font-body">
          © {new Date().getFullYear()} Shopilot AI. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default AppFooter;
