import Header from "../component/Header";
import Footer from "../component/Footer";

const MainLayout = ({ children }) => {
  return (
    <>
      <Header />
      <main style={{ minHeight: "80vh" }}>{children}</main>
      <Footer />
    </>
  );
};

export default MainLayout;
