import { Layout, BackTop } from "antd";
import { ArrowUpOutlined } from "@ant-design/icons";
import Navbar from "../Components/Navbar/Navbar";
import FooterSection from "../Components/Footer/FooterSection";
import Ctasection from "../Components/Cta/Ctasection";
import { Outlet } from "react-router-dom";

const { Header, Content, Footer } = Layout;

export default function MainLayout() {
  return (
    <Layout>
      <Header
        style={{
          position: "fixed",
          width: "100%",
          zIndex: 1000,
          background: "#fff",
          height: "80px",
          boxShadow: "0 2px 8px #f0f1f2",
        }}
      >
        <Navbar />
      </Header>

      <Content style={{ marginTop: "80px" }}>
        <Outlet /> {/* PAGE CONTENT HERE */}
        <BackTop visibilityHeight={200} style={{ right: 30, bottom: 40 }}>
          <div
            style={{
              height: 40,
              width: 40,
              background: "#0A9D96",
              textAlign: "center",
              lineHeight: "40px",
              borderRadius: "50%",
            }}
          >
            <ArrowUpOutlined />
          </div>
        </BackTop>
      </Content>

      <Footer style={{ background: "transparent" }}>
        <Ctasection />
        <FooterSection />
      </Footer>
    </Layout>
  );
}
