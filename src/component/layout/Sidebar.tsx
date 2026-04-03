// component/layout/Sidebar.tsx or wherever your sidebar component is
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAppDispatch } from "@/store/store";
import { logoutApi } from "@/store/adminSlice";
import Navigator from "@/extra/Navigator";
import logo from "../../assets/images/logo.png";
import sideBarLogo from "../../assets/images/logo.png";
import { toast } from "react-toastify";
import $ from "jquery";
import { projectName } from "@/utils/config";
import CommonDialog from "@/utils/CommonDialog";
import User from "@/assets/images/user";
import Agency from "@/assets/images/Agency";
import Host from "@/assets/images/host";
import HostRequest from "@/assets/images/hostRequest";
import Impression from "@/assets/images/impression";
import GiftCategory from "@/assets/images/giftCategory";
import Gift from "@/assets/images/gift";
import DailyCheckInReward from "@/assets/images/dailyCheckInReward";
import Plan from "@/assets/images/plan";
import Vipplan_benefits from "@/assets/images/vipplan_benefits";
import WithdrawRequest from "@/assets/images/withdrawRequest";
import LogOut from "@/assets/images/LogOut";

const Sidebar = () => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [showDialog, setShowDialog] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = () => {
    setShowDialog(true);
  };

  const handleOnClick = () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("dialog");
    }
  };

  const confirmLogout = async () => {
    if (isLoggingOut) return;
    
    setIsLoggingOut(true);
    try {
      // Clear Redux state
      dispatch(logoutApi());
      
      toast.success("Logout successful");
      
      // Force full page reload to reset everything
      setTimeout(() => {
        window.location.href = "/";
      }, 500);
      
    } catch (error) {
      console.error("Logout error:", error);
      // Still redirect on error
      window.location.href = "/";
    } finally {
      setIsLoggingOut(false);
      setShowDialog(false);
    }
  };

  // Add AI Character SVG icon (you can replace this with your own icon)
  const AICharacterIcon = () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      fill="currentColor"
      className="bi bi-robot"
      viewBox="0 0 16 16"
    >
      <path d="M6 12.5a.5.5 0 0 1 .5-.5h3a.5.5 0 0 1 0 1h-3a.5.5 0 0 1-.5-.5ZM3 8.062C3 6.76 4.235 5.765 5.53 5.886a26.58 26.58 0 0 0 4.94 0C11.765 5.765 13 6.76 13 8.062v1.157a.933.933 0 0 1-.765.935c-.845.147-2.34.346-4.235.346-1.895 0-3.39-.199-4.235-.346A.933.933 0 0 1 3 9.219V8.062Zm4.542-.827a.25.25 0 0 0-.217.068l-.92.9a24.767 24.767 0 0 1-1.871-.183.25.25 0 0 0-.068.495c.55.076 1.232.149 2.02.193a.25.25 0 0 0 .189-.071l.754-.736.847 1.71a.25.25 0 0 0 .404.062l.932-.97a25.286 25.286 0 0 0 1.922-.188.25.25 0 0 0-.068-.495c-.538.074-1.207.145-1.98.189a.25.25 0 0 0-.166.076l-.754.785-.842-1.7a.25.25 0 0 0-.182-.135Z"/>
      <path d="M8.5 1.866a1 1 0 1 0-1 0V3h-2A4.5 4.5 0 0 0 1 7.5V8a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1v1a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-1a1 1 0 0 0 1-1V9a1 1 0 0 0-1-1v-.5A4.5 4.5 0 0 0 10.5 3h-2V1.866ZM14 7.5V13a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V7.5A3.5 3.5 0 0 1 5.5 4h5A3.5 3.5 0 0 1 14 7.5Z"/>
    </svg>
  );

  const genralMenu = [
    {
      name: "Dashboard",
      path: "/dashboard",
      navSVG: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          fill="currentColor"
          className="bi bi-border-all"
          viewBox="0 0 16 16"
        >
          <path d="M0 0h16v16H0zm1 1v6.5h6.5V1zm7.5 0v6.5H15V1zM15 8.5H8.5V15zM7.5 15V8.5H1V15z" />
        </svg>
      ),
    },
    {
      name: "User",
      path: "/User/User",
      path4: "/User/UserInfoPage",
      path2: "/User/CoinPlanHistoryPage",
      path3: "/PurchaseCoinPlanHistory",
      navSVG: <User />,
      onClick: handleOnClick,
    },
    {
      name: "AI Characters",
      path: "/AIcharacters",
      navSVG: <AICharacterIcon />,
      onClick: handleOnClick,
    },
  ];

  const giftAndRewards = [
    {
      name: "Gift Category",
      path: "/GiftCategory",
      navSVG: <GiftCategory />,
      onClick: handleOnClick,
    },
    {
      name: "Gift",
      path: "/GiftPage",
      navSVG: <Gift />,
      onClick: handleOnClick,
    },
    {
      name: "Daily CheckIn",
      path: "/DailyCheckInReward",
      navSVG: <DailyCheckInReward />,
      onClick: handleOnClick,
    },
  ];

  const packages = [
    {
      name: "Plan",
      path: "/Plan",
      navSVG: <Plan />,
      onClick: handleOnClick,
    },
    {
      name: "Vip Plan Benefits",
      path: "/VipPlanPrevilage",
      navSVG: <Vipplan_benefits />,
      onClick: handleOnClick,
    },
  ];

  const finance = [
    {
      name: "Withdrawal",
      path: "/WithdrawRequest",
      navSVG: <WithdrawRequest />,
      onClick: handleOnClick,
    },
  ];

  const setting = [
    {
      name: "Setting",
      path: "/Setting",
      navSVG: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="21"
          height="21"
          fill="currentColor"
          className="bi bi-gear"
          viewBox="0 0 16 16"
        >
          <path d="M8 4.754a3.246 3.246 0 1 0 0 6.492 3.246 3.246 0 0 0 0-6.492M5.754 8a2.246 2.246 0 1 1 4.492 0 2.246 2.246 0 0 1-4.492 0" />
          <path d="M9.796 1.343c-.527-1.79-3.065-1.79-3.592 0l-.094.319a.873.873 0 0 1-1.255.52l-.292-.16c-1.64-.892-3.433.902-2.54 2.541l.159.292a.873.873 0 0 1-.52 1.255l-.319.094c-1.79.527-1.79 3.065 0 3.592l.319.094a.873.873 0 0 1 .52 1.255l-.16.292c-.892 1.64.901 3.434 2.541 2.54l.292-.159a.873.873 0 0 1 1.255.52l.094.319c.527 1.79 3.065 1.79 3.592 0l.094-.319a.873.873 0 0 1 1.255-.52l.292.16c1.64.893 3.434-.902 2.54-2.541l-.159-.292a.873.873 0 0 1 .52-1.255l.319-.094c1.79-.527 1.79-3.065 0-3.592l-.319-.094a.873.873 0 0 1-.52-1.255l.16-.292c.893-1.64-.902-3.433-2.541-2.54l-.292.159a.873.873 0 0 1-1.255-.52zm-2.633.283c.246-.835 1.428-.835 1.674 0l.094.319a1.873 1.873 0 0 0 2.693 1.115l.291-.16c.764-.415 1.6.42 1.184 1.185l-.159.292a1.873 1.873 0 0 0 1.116 2.692l.318.094c.835.246.835 1.428 0 1.674l-.319.094a1.873 1.873 0 0 0-1.115 2.693l.16.291c.415.764-.42 1.6-1.185 1.184l-.291-.159a1.873 1.873 0 0 0-2.693 1.116l-.094.318c-.246.835-1.428.835-1.674 0l-.094-.319a1.873 1.873 0 0 0-2.692-1.115l-.292.16c-.764.415-1.6-.42-1.184-1.185l.159-.291A1.873 1.873 0 0 0 1.945 8.93l-.319-.094c-.835-.246-.835-1.428 0-1.674l.319-.094A1.873 1.873 0 0 0 3.06 4.377l-.16-.292c-.415-.764.42-1.6 1.185-1.184l.292.159a1.873 1.873 0 0 0 2.692-1.115z" />
        </svg>
      ),
      onClick: handleOnClick,
    },
    {
      name: "Profile",
      path: "/adminProfile",
      navSVG: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="21"
          height="21"
          fill="currentColor"
          className="bi bi-person"
          viewBox="0 0 16 16"
        >
          <path d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6m2-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0m4 8c0 1-1 1-1 1H3s-1 0-1-1 1-4 6-4 6 3 6 4m-1-.004c-.001-.246-.154-.986-.832-1.664C11.516 10.68 10.289 10 8 10s-3.516.68-4.168 1.332c-.678.678-.83 1.418-.832 1.664z" />
        </svg>
      ),
      onClick: handleOnClick,
    },
    {
      name: "LogOut",
      navSVG: <LogOut />,
      onClick: handleLogout,
    },
  ];

  const hostAndAgency = [
  {
    name: "Trait",
    path: "/Impression",
    navSVG: <Impression />,
    onClick: handleOnClick,
  },
];

  return (
    <>
      <CommonDialog
        open={showDialog}
        onCancel={() => setShowDialog(false)}
        onConfirm={confirmLogout}
        text={"LogOut"}
        loading={isLoggingOut}
      />
      <div className="mainSidebar">
        <SideMenuJS />
        <div className="sideBar" style={{ marginBottom: "40px", zIndex: 999 }}>
          <div
            style={{
              paddingLeft: "0px",
              backgroundColor: "white",
              position: "sticky",
              top: "0",
            }}
          >
            <div className="sideBarLogo">
              <div className="logo d-flex " style={{ alignItems: "center" }}>
                <div style={{ width: "50px" }}>
                  <img src={sideBarLogo.src} width={40} height={40} alt="" />
                </div>
                <h3
                  className="cursor text-nowrap  "
                  style={{ color: "#535354", fontSize: "1.375rem" }}
                >
                  {projectName}
                </h3>
              </div>
              <i className="ri-close-line closeIcon navToggle"></i>
              <div className="blackBox navToggle"></div>
            </div>
          </div>
          <div className="navigation side">
            <nav style={{ marginBottom: "30px" }}>
              <ul
                className={`mainMenu webMenu`}
                style={{ padding: "10px 0.75rem" }}
              >
                <p className="navTitle">General</p>
                {genralMenu.map((res: any, i: any) => {
                  return (
                    <Navigator
                      key={`general-${i}`}
                      name={res?.name}
                      path={res?.path}
                      path2={res?.path2}
                      path3={res?.path3}
                      path4={res?.path4}
                      navIcon={res?.navIcon}
                      navSVG={res?.navSVG}
                      onClick={res?.onClick && res?.onClick}
                    >
                      {res?.subMenu && (
                        <ul className={`subMenu`}>
                          <span className="subhead">{res?.name}</span>
                          {res?.subMenu?.map((subMenu: any) => {
                            return (
                              <Navigator
                                name={subMenu.subName}
                                path={subMenu.subPath}
                                onClick={subMenu.onClick}
                                key={subMenu.subPath}
                              />
                            );
                          })}
                        </ul>
                      )}
                    </Navigator>
                  );
                })}

                <p className="navTitle">TaitNavigation </p>
                {hostAndAgency.map((res: any, i: any) => {
                  return (
                    <Navigator
                      key={`host-${i}`}
                      name={res?.name}
                      path={res?.path}
                      path2={res?.path2}
                      path3={res?.path3}
                      path4={res?.path4}
                      navIcon={res?.navIcon}
                      navSVG={res?.navSVG}
                      onClick={res?.onClick && res?.onClick}
                    >
                      {res?.subMenu && (
                        <ul className={`subMenu`}>
                          <span className="subhead">{res?.name}</span>
                          {res?.subMenu?.map((subMenu: any) => {
                            return (
                              <Navigator
                                name={subMenu.subName}
                                path={subMenu.subPath}
                                onClick={subMenu.onClick}
                                key={subMenu.subPath}
                              />
                            );
                          })}
                        </ul>
                      )}
                    </Navigator>
                  );
                })}

                <p className="navTitle">Gift & Rewards</p>
                {giftAndRewards.map((res: any, i: any) => {
                  return (
                    <Navigator
                      key={`gift-${i}`}
                      name={res?.name}
                      path={res?.path}
                      path2={res?.path2}
                      path3={res?.path3}
                      path4={res?.path4}
                      navIcon={res?.navIcon}
                      navSVG={res?.navSVG}
                      onClick={res?.onClick && res?.onClick}
                    >
                      {res?.subMenu && (
                        <ul className={`subMenu`}>
                          <span className="subhead">{res?.name}</span>
                          {res?.subMenu?.map((subMenu: any) => {
                            return (
                              <Navigator
                                name={subMenu.subName}
                                path={subMenu.subPath}
                                onClick={subMenu.onClick}
                                key={subMenu.subPath}
                              />
                            );
                          })}
                        </ul>
                      )}
                    </Navigator>
                  );
                })}

                <p className="navTitle">Packages</p>
                {packages.map((res: any, i: any) => {
                  return (
                    <Navigator
                      key={`package-${i}`}
                      name={res?.name}
                      path={res?.path}
                      path2={res?.path2}
                      path3={res?.path3}
                      path4={res?.path4}
                      navIcon={res?.navIcon}
                      navSVG={res?.navSVG}
                      onClick={res?.onClick && res?.onClick}
                    >
                      {res?.subMenu && (
                        <ul className={`subMenu`}>
                          <span className="subhead">{res?.name}</span>
                          {res?.subMenu?.map((subMenu: any) => {
                            return (
                              <Navigator
                                name={subMenu.subName}
                                path={subMenu.subPath}
                                onClick={subMenu.onClick}
                                key={subMenu.subPath}
                              />
                            );
                          })}
                        </ul>
                      )}
                    </Navigator>
                  );
                })}

                <p className="navTitle">Finance</p>
                {finance.map((res: any, i: any) => {
                  return (
                    <Navigator
                      key={`finance-${i}`}
                      name={res?.name}
                      path={res?.path}
                      path2={res?.path2}
                      path3={res?.path3}
                      path4={res?.path4}
                      navIcon={res?.navIcon}
                      navSVG={res?.navSVG}
                      onClick={res?.onClick && res?.onClick}
                    >
                      {res?.subMenu && (
                        <ul className={`subMenu`}>
                          <span className="subhead">{res?.name}</span>
                          {res?.subMenu?.map((subMenu: any) => {
                            return (
                              <Navigator
                                name={subMenu.subName}
                                path={subMenu.subPath}
                                onClick={subMenu.onClick}
                                key={subMenu.subPath}
                              />
                            );
                          })}
                        </ul>
                      )}
                    </Navigator>
                  );
                })}
                
                <p className="navTitle">Setting</p>
                {setting.map((res: any, i: any) => {
                  return (
                    <Navigator
                      key={`setting-${i}`}
                      name={res?.name}
                      path={res?.path}
                      navIcon={res?.navIcon}
                      navSVG={res?.navSVG}
                      onClick={res?.onClick && res?.onClick}
                    >
                      {res?.subMenu && (
                        <ul className={`subMenu`}>
                          <span className="subhead">{res?.name}</span>
                          {res?.subMenu?.map((subMenu: any) => {
                            return (
                              <Navigator
                                name={subMenu.subName}
                                path={subMenu.subPath}
                                onClick={subMenu.onClick}
                                key={subMenu.subPath}
                              />
                            );
                          })}
                        </ul>
                      )}
                    </Navigator>
                  );
                })}
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;

export const SideMenuJS = () => {
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    $(".subMenu").hide();

    // ============== sidemenu toggle ==================
    const handleNav = (event: any) => {
      const target = event.currentTarget;
      $(".subMenu").not($(target).next(".subMenu")).slideUp();
      $(".mainMenu i").not($(target).children("i")).removeClass("rotate90");
      $(target).next(".subMenu").slideToggle();
      $(target).children("i").toggleClass("rotate90");
    };
    $(".mainMenu.webMenu > li > a").on("click", handleNav);

    // ============== sidebar toggle ==================
    const handleSidebar = () => {
      // Sidemenu Off In Mobile Menu
      $(".subMenu").slideUp();
      $(".mainMenu i").removeClass("rotate90");
      // Mobile Menu Class
      $(".mainAdminGrid").toggleClass("webAdminGrid");
      $(".mainMenu").toggleClass("mobMenu webMenu");
      setMenu(menu ? false : true);
    };
    $(".navToggle").on("click", handleSidebar);

    return () => {
      $(".mainMenu > li > a").off("click", handleNav);
      $(".navToggle").off("click", handleSidebar);
    };
  }, [menu]);
  return null;
};