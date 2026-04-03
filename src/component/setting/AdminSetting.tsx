// import Button from "@/extra/Button";
// import { ExInput, Textarea } from "@/extra/Input";
// import ToggleSwitch from "@/extra/TogggleSwitch";
// import {
//   getDefaultCurrency,
//   getSetting,
//   handleSetting,
//   updateSetting,
// } from "@/store/settingSlice";
// import { RootStore, useAppDispatch } from "@/store/store";

// import { isSkeleton } from "@/utils/allSelector";
// import React, { useEffect, useState } from "react";
// import { useSelector } from "react-redux";
// import coin from "@/assets/images/coin.png";
// import InfoTooltip from "@/extra/InfoTooltip";
// import { agoracontent } from "@/extra/infoContent";

// interface ErrorState {
//   privacyPolicyLinkText: string;
//   tncText: any;
//   taxText: any;
//   loginBonus: any;
//   firebaseKeyText: string;
//   minWithdrawText: string;
//   zegoAppId: string;
//   agoraAppId: string;
//   agoraAppCertificate: string;
//   minCoinsToConvert: string;
//   adminCommissionRate: string;
//   maxFreeChatMessages: string;
//   chatInteractionRate: string;
//   maleRandomCallRate: string;
//   femalRandomCallRate: string;
//   generalRadomCallRate: string;
//   audioPrivateCallRate: string;
//   videoPrivateCallRate: string;
// }

// const AdminSetting = () => {
//   const roleSkeleton = useSelector(isSkeleton);
//   const { setting }: any = useSelector((state: RootStore) => state?.setting);
//   const { defaultCurrency } = useSelector((state: RootStore) => state.setting);

//   const [privacyPolicyLinkText, setPrivacyPolicyLinkText] = useState<any>();
//   const [tncText, setTncText] = useState<any>();
//   const [loginBonus, setLoginBonus] = useState<any>(1000);
//   const [firebaseKeyText, setFirebaseKeyText] = useState<any>(`{
//       "type": "service_account",
//       "project_id": "demo-project",
//       ...
//       "client_email": "firebase-adminsdk-demo@demo-project.iam.gserviceaccount.com",
//       ...
//     }`);
//   const [minWithdrawText, setmMinWithdrawText] = useState<any>();
//   const [agoraAppId, setAgoraAppId] = useState<any>("c2b63c57c5f54c199ad088be248");
//   const [agoraAppCertificate, setAgoraAppCertificate] = useState<any>("214fdgb63c57c5f54c199ad088be248");
//   const [minCoinsToConvert, setMinCoinsToConvert] = useState<any>(500);
//   const [chatInteractionRate, setChatInteractionRate] = useState("10");
//   const [maxFreeChatMessages, setMaxFreeChatMessages] = useState("1");
//   const [adminCommissionRate, setAdminCommissionRate] = useState("40");

//   const [maleRandomCallRate, setMaleRandomCallRate] = useState("40");
//   const [femalRandomCallRate, setFemaleRandomCallRate] = useState("30");
//   const [generalRadomCallRate, setGeneralRadomCallRate] = useState("50");
//   const [audioPrivateCallRate, setAudioPrivateCallRate] = useState("50");
//   const [videoPrivateCallRate, setVideoPrivateCallRate] = useState("60");

//   const [isAppActive, setIsAppActive] = useState(false);
//   const [isAutoRefreshEnabled, setIsAutoRefreshEnabled] = useState(false);

//   const [data, setData] = useState<any>();

//   const [error, setError] = useState<any>({
//     privacyPolicyLinkText: "",
//     tncText: "",
//     taxText: "",
//     loginBonus: "",
//     firebaseKey: "",
//     minWithdrawText: "",
//     geminiKey: "",
//     agoraAppId: "",
//     agoraAppCertificate: "",
//     minCoinsToConvert: "",
//     adminCommissionRate: "",
//     maxFreeChatMessages: "",
//     chatInteractionRate: "",
//     maleRandomCallRate: "",
//     femalRandomCallRate: "",
//     generalRadomCallRate: "",
//     audioPrivateCallRate: "",
//     videoPrivateCallRate: "",
//     isAutoRefreshEnabled: "",
//   });

//   const dispatch = useAppDispatch();

//   useEffect(() => {
//     dispatch(getSetting());
//   }, [dispatch]);

//   useEffect(() => {
//     dispatch(getDefaultCurrency());
//   }, [dispatch]);

//   useEffect(() => {
//     setData(setting);
//   }, [setting]);

//   useEffect(() => {
//     setPrivacyPolicyLinkText(setting?.privacyPolicyLink);
//     setTncText(setting?.termsOfUsePolicyLink);
//     setLoginBonus(setting?.loginBonus);
//     setFirebaseKeyText(JSON.stringify(setting?.privateKey));
//     setmMinWithdrawText(setting?.minWithdrawalRequestedAmount);
//     setAgoraAppId(setting?.agoraAppId);
//     setAgoraAppCertificate(setting?.agoraAppCertificate);
//     setMinCoinsToConvert(setting?.minCoinsToConvert);
//     setAdminCommissionRate(setting?.adminCommissionRate);
//     setMaxFreeChatMessages(setting?.maxFreeChatMessages);
//     setChatInteractionRate(setting?.chatInteractionRate);
//     setMaleRandomCallRate(setting?.maleRandomCallRate);
//     setFemaleRandomCallRate(setting?.femaleRandomCallRate);
//     setGeneralRadomCallRate(setting?.generalRandomCallRate);
//     setAudioPrivateCallRate(setting?.audioPrivateCallRate);
//     setVideoPrivateCallRate(setting?.videoPrivateCallRate);
//     setIsAppActive(setting?.isAppEnabled);
//     setIsAutoRefreshEnabled(setting?.isAutoRefreshEnabled);
//   }, [setting]);

//   const handleSettingSwitch: any = (id: any, type: any) => {

//     const payload = {
//       settingId: id,
//       type: type,
//     };
//     dispatch(handleSetting(payload));
//   };

//   const handleSubmit = (e: any) => {
//     e.preventDefault();

//     if (
//       !privacyPolicyLinkText ||
//       !tncText ||
//       !loginBonus ||
//       !firebaseKeyText ||
//       !minCoinsToConvert ||
//       !agoraAppId ||
//       !agoraAppCertificate ||
//       !adminCommissionRate ||
//       !maxFreeChatMessages ||
//       !chatInteractionRate ||
//       !maleRandomCallRate ||
//       !femalRandomCallRate ||
//       !generalRadomCallRate ||
//       !audioPrivateCallRate ||
//       !videoPrivateCallRate
//     ) {
//       {
//         let error = {} as ErrorState;
//         if (!privacyPolicyLinkText)
//           error.privacyPolicyLinkText = "privacyPolicyLink Is Required !";
//         if (!tncText) error.tncText = "Terms and Condition Is Required !";
//         if (!loginBonus) error.loginBonus = "LoginBonus Is Required !";
//         if (!firebaseKeyText)
//           error.firebaseKeyText = "FirbaseKey Is Required !";
//         if (!agoraAppId) error.agoraAppId = "AgoraappId Is Required !";
//         if (!agoraAppCertificate)
//           error.agoraAppCertificate = "AgoraApp SignIn Is Required !";
//         if (!minCoinsToConvert)
//           error.minCoinsToConvert =
//             "Minimum Coins For Withdrawal is Required !";

//         if (!adminCommissionRate)
//           error.adminCommissionRate = "Admin Commission Rate is Required !";

//         if (!maxFreeChatMessages)
//           error.maxFreeChatMessages = "Maximum Free Chat Message is Required !";

//         if (!chatInteractionRate)
//           error.chatInteractionRate = "Chat Interaction Rate is Required !";

//         if (!maleRandomCallRate)
//           error.maleRandomCallRate = "Male Radom Call Rate is Required !";

//         if (!femalRandomCallRate)
//           error.femalRandomCallRate = "Female Radnom Call Rate is Required !";

//         if (!generalRadomCallRate)
//           error.generalRadomCallRate = "Genral Radnom Call Rate is Required !";

//         if (!audioPrivateCallRate)
//           error.audioPrivateCallRate = "Audio Private Call Rate is Required !";

//         if (!videoPrivateCallRate)
//           error.videoPrivateCallRate = "Video Private Call Rate is Required !";

//         return setError({ ...error });
//       }
//     } else {
//       let settingDataSubmit = {
//         privacyPolicyLink: privacyPolicyLinkText,
//         loginBonus: parseInt(loginBonus),
//         privateKey: firebaseKeyText,
//         agoraAppId: agoraAppId,
//         agoraAppCertificate: agoraAppCertificate,
//         minCoinsToConvert,
//         adminCommissionRate,
//         maxFreeChatMessages,
//         chatInteractionRate,
//         audioPrivateCallRate,
//         videoPrivateCallRate,
//         maleRandomCallRate,
//         femaleRandomCallRate: femalRandomCallRate,
//         generalRandomCallRate: generalRadomCallRate,
//       };

//       const payload = {
//         settingId: data?._id,
//         settingDataSubmit,
//       };

//       dispatch(updateSetting(payload));
//     }
//   };

//   return (
//     <>
//       <div className="mainSetting">
//         <form onSubmit={handleSubmit} id="expertForm">
//           <div className="d-flex justify-content-end">
//             <div className="">
//               <Button
//                 type={`submit`}
//                 className={`text-light m10-left fw-bold`}
//                 text={`Submit`}
//                 style={{ backgroundColor: "#9f5aff" }}
//               // style={{ backgroundColor: "#1ebc1e" }}
//               />
//             </div>
//           </div>
//           <div className="settingBox row">


//             <div className="col-12 col-md-6 mt-3">
//               <div className="settingBoxOuter">
//                 <div className="settingBoxHeader">
//                   <h4 className="settingboxheader">App Active Setting</h4>
//                   <hr style={{ width: "95%", margin: "5px 9px" }} />
//                 </div>
//                 <div
//                   className="d-flex justify-content-between align-items-start"
//                   style={{
//                     paddingRight: "20px",
//                   }}
//                 >
//                   {roleSkeleton === true ? (
//                     <>
//                       <div
//                         className="skeleton mb-4"
//                         style={{
//                           height: "24px",
//                           width: "60%",
//                           marginLeft: "15px",
//                         }}
//                       ></div>

//                       <div
//                         className="skeleton mb-4"
//                         style={{
//                           height: "24px",
//                           width: "7%",
//                           borderRadius: "20px",
//                         }}
//                       ></div>
//                     </>
//                   ) : (
//                     <>
//                       <p className="isfake">
//                         Show app as active{" "}
//                         <span className="" style={{ fontSize: "12px" }}>
//                           (Enable/Disable)
//                         </span>
//                       </p>

//                       <div>
//                         <ToggleSwitch
//                           onClick={() => {

//                             handleSettingSwitch(setting?._id, "isAppEnabled");
//                           }}
//                           value={isAppActive}
//                         />
//                       </div>
//                     </>
//                   )}
//                 </div>
//               </div>
//             </div>

//             <div className="col-12 col-md-6 mt-3">
//               <div className="settingBoxOuter">
//                 <div className="settingBoxHeader">
//                   <h4 className="settingboxheader">
//                     Screen Load Behavior Setting
//                   </h4>
//                   <hr style={{ width: "95%", margin: "5px 9px" }} />
//                 </div>
//                 <div
//                   className="d-flex justify-content-between align-items-start"
//                   style={{
//                     paddingRight: "20px",
//                   }}
//                 >
//                   {roleSkeleton === true ? (
//                     <>
//                       <div
//                         className="skeleton mb-4"
//                         style={{
//                           height: "24px",
//                           width: "60%",
//                           marginLeft: "15px",
//                         }}
//                       ></div>

//                       <div
//                         className="skeleton mb-4"
//                         style={{
//                           height: "24px",
//                           width: "7%",
//                           borderRadius: "20px",
//                         }}
//                       ></div>
//                     </>
//                   ) : (
//                     <>
//                       <p className="isfake">
//                         Automatically reload data on screen in app{" "}
//                         <span className="" style={{ fontSize: "12px" }}>
//                           (Enable/Disable)
//                         </span>
//                       </p>

//                       <div>
//                         <ToggleSwitch
//                           onClick={() => {

//                             handleSettingSwitch(
//                               setting?._id,
//                               "isAutoRefreshEnabled"
//                             );
//                           }}
//                           value={isAutoRefreshEnabled}
//                         />
//                       </div>
//                     </>
//                   )}
//                 </div>
//               </div>
//             </div>

//             <div className="col-12 col-md-6 mt-3 ">
//               <div className="settingBoxOuter">
//                 <div className="settingBoxHeader">
//                   <h4 className="settingboxheader">Coin Setting</h4>
//                   <hr style={{ width: "95%", margin: "5px 9px" }} />
//                 </div>
//                 {roleSkeleton ? (
//                   <>
//                     <div
//                       className="row align-items-center mb-4"
//                       style={{ marginLeft: "5px" }}
//                     >
//                       <div className="col-5">
//                         <div
//                           className="skeleton mb-2"
//                           style={{ height: "18px", width: "80%" }}
//                         ></div>
//                         <div
//                           className="skeleton"
//                           style={{
//                             height: "40px",
//                             borderRadius: "8px",
//                             width: "100%",
//                           }}
//                         ></div>
//                       </div>

//                       {/* Equal symbol spacing */}
//                       <div className="col-1 d-flex justify-content-center">
//                         <div style={{ fontSize: "24px", opacity: 0.4 }}>=</div>
//                       </div>

//                       <div className="col-5">
//                         <div
//                           className="skeleton mb-2"
//                           style={{ height: "18px", width: "80%" }}
//                         ></div>
//                         <div
//                           className="skeleton"
//                           style={{
//                             height: "40px",
//                             borderRadius: "8px",
//                             width: "100%",
//                           }}
//                         ></div>
//                       </div>
//                     </div>

//                     {/* Admin Commission Charge */}
//                     <div className="mt-2 mb-2">
//                       <div
//                         className="skeleton mb-2"
//                         style={{
//                           height: "18px",
//                           width: "60%",
//                           marginLeft: "10px",
//                         }}
//                       ></div>
//                       <div
//                         className="skeleton"
//                         style={{
//                           height: "40px",
//                           width: "97%",
//                           borderRadius: "8px",
//                           marginLeft: "10px",
//                         }}
//                       ></div>
//                     </div>
//                   </>
//                 ) : (
//                   <div style={{ padding: "0px 20px 10px" }}>
//                     <div className="row">
//                       <div className="col-6 d-flex align-items-center">
//                         <ExInput
//                           type={`text`}
//                           id={`amount`}
//                           name={`amount`}
//                           label={`Amount (${defaultCurrency?.symbol})`}
//                           placeholder={`Amount`}
//                           errorMessage={error.agoraAppId && error.agoraAppId}
//                           readOnly={true}
//                           value={`1 `}
//                         />
//                         <span
//                           className="d-block mt-4"
//                           style={{
//                             marginLeft: "20px",
//                           }}
//                         >
//                           =
//                         </span>
//                       </div>

//                       <div
//                         className="col-6"
//                         style={{
//                           paddingLeft: "0px",
//                         }}
//                       >
//                         <ExInput
//                           type={`number`}
//                           id={`coin`}
//                           name={`coin`}
//                           label={`Coin (how many coins for withdrawal)`}
//                           placeholder={`Coin (how many coins for withdrawal)`}
//                           errorMessage={
//                             error.minCoinsToConvert && error.minCoinsToConvert
//                           }
//                           value={minCoinsToConvert}
//                           onChange={(e: any) => {
//                             setMinCoinsToConvert(e.target.value);
//                             if (!e.target.value) {
//                               return setError({
//                                 ...error,
//                                 minCoinsToConvert: `Minimum Coin For Withdrawal Is Required`,
//                               });
//                             } else if (e.target.value <= 0) {
//                               return setError({
//                                 ...error,
//                                 minCoinsToConvert: `Minimum coin for withdrawal can not less than 0`,
//                               });
//                             } else {
//                               return setError({
//                                 ...error,
//                                 minCoinsToConvert: "",
//                               });
//                             }
//                           }}
//                         />
//                       </div>
//                     </div>

//                     <div className="col-12">
//                       <ExInput
//                         type={`number`}
//                         id={`admincommissioncharge`}
//                         name={`admincommissioncharge`}
//                         label={`Admin Commission Charge (%)`}
//                         placeholder={`Admin Commission Charge (%)`}
//                         errorMessage={
//                           error.adminCommissionRate && error.adminCommissionRate
//                         }
//                         value={adminCommissionRate}
//                         onChange={(e: any) => {
//                           setAdminCommissionRate(e.target.value);
//                           if (!e.target.value) {
//                             return setError({
//                               ...error,
//                               adminCommissionRate: `Admin Commission Charge is Required !`,
//                             });
//                           } else if (e.target.value > 100) {
//                             return setError({
//                               ...error,
//                               adminCommissionRate: `Admin Commission Charge can not greater than 100`,
//                             });
//                           } else if (e.target.value <= 0) {
//                             return setError({
//                               ...error,
//                               adminCommissionRate: `Admin Commission Charge can not less than 0`,
//                             });
//                           } else {
//                             return setError({
//                               ...error,
//                               adminCommissionRate: "",
//                             });
//                           }
//                         }}
//                       />
//                     </div>
//                   </div>
//                 )}
//               </div>
//             </div>



//             <div className="col-12 col-md-6 mt-3 ">
//               <div className="settingBoxOuter">
//                 <div className="settingBoxHeader">
//                   <h4 className="settingboxheader">Chat Setting</h4>
//                   <hr style={{ width: "95%", margin: "5px 9px" }} />
//                 </div>
//                 {roleSkeleton ? (
//                   <>
//                     {Array.from({ length: 2 }).map((_, index) => (
//                       <div key={index} className="mb-4">
//                         {/* Label skeleton */}
//                         <div
//                           className="skeleton mb-3"
//                           style={{
//                             height: "24px",
//                             width: "40%",
//                             marginLeft: "15px",
//                           }}
//                         ></div>

//                         {/* Input skeleton */}
//                         <div
//                           className="skeleton"
//                           style={{
//                             height: "40px",
//                             width: "97%",
//                             borderRadius: "8px",
//                             marginLeft: "10px",
//                           }}
//                         ></div>
//                       </div>
//                     ))}
//                   </>
//                 ) : (
//                   <div style={{ padding: "0px 20px 10px" }}>
//                     <div className="col-12 ">
//                       <ExInput
//                         type={`number`}
//                         id={`maxfreechatmsg`}
//                         name={`maxfreechatmsg`}
//                         label={`Maximum Free Chat Message (User)`}
//                         placeholder={`Maximum Free Chat Message (User)`}
//                         errorMessage={
//                           error.maxFreeChatMessages && error.maxFreeChatMessages
//                         }
//                         value={maxFreeChatMessages}
//                         onChange={(e: any) => {
//                           setMaxFreeChatMessages(e.target.value);
//                           if (!e.target.value) {
//                             return setError({
//                               ...error,
//                               maxFreeChatMessages: `Maximum Free Chat Message is required !`,
//                             });
//                           } else if (e.target.value <= 0) {
//                             return setError({
//                               ...error,
//                               maxFreeChatMessages: `Max free chat message can not less than 0`,
//                             });
//                           } else {
//                             return setError({
//                               ...error,
//                               maxFreeChatMessages: "",
//                             });
//                           }
//                         }}
//                       />
//                     </div>

//                     <div className="col-12 ">
//                       <ExInput
//                         type={`number`}
//                         id={`chatInteractionRate`}
//                         name={`chatInteractionRate`}
//                         // label={`Chat Interaction Rate ${coin image}`}
//                         label={
//                           <span>
//                             Chat Interaction Rate{" "}
//                             <img
//                               src={coin.src} // or import coin from '@/assets/coin.png' and use coin.src
//                               alt="coin"
//                               style={{
//                                 width: 20,
//                                 height: 20,
//                                 verticalAlign: "middle",
//                               }}
//                             />
//                           </span>
//                         }
//                         placeholder={`Chat Interaction Rate`}
//                         errorMessage={
//                           error.chatInteractionRate && error.chatInteractionRate
//                         }
//                         value={chatInteractionRate}
//                         onChange={(e: any) => {
//                           setChatInteractionRate(e.target.value);
//                           if (!e.target.value) {
//                             return setError({
//                               ...error,
//                               chatInteractionRate: `Chat Interaction Rate Is Required !`,
//                             });
//                           } else if (e.target.value <= 0) {
//                             return setError({
//                               ...error,
//                               chatInteractionRate: `chat interaction rate can not less than 0`,
//                             });
//                           } else {
//                             return setError({
//                               ...error,
//                               chatInteractionRate: "",
//                             });
//                           }
//                         }}
//                       />
//                     </div>
//                   </div>
//                 )}
//               </div>
//             </div>

//             <div className="col-12 col-md-6 mt-3 ">
//               <div className="settingBoxOuter">
//                 <div className="settingBoxHeader">
//                   <h4 className="settingboxheader">Call Charge Setting</h4>
//                   <hr style={{ width: "95%", margin: "5px 9px" }} />
//                 </div>

//                 {roleSkeleton ? (
//                   <>
//                     <div
//                       className="skeleton mb-4"
//                       style={{
//                         height: "24px",
//                         width: "40%",
//                         marginLeft: "15px",
//                       }}
//                     ></div>

//                     {/* Section title: Random Call Charge */}
//                     <div
//                       className="skeleton mb-3"
//                       style={{ height: "1px", width: "100%" }}
//                     ></div>

//                     {/* Male, Female, Both Inputs */}
//                     <div className="row mb-4">
//                       {[...Array(3)].map((_, i) => (
//                         <div key={i} className="col-4">
//                           <div
//                             className="skeleton mb-2"
//                             style={{
//                               height: "16px",
//                               width: "20%",
//                               marginLeft: i === 0 ? "10px" : "",
//                             }}
//                           ></div>
//                           <div
//                             className="skeleton"
//                             style={{
//                               height: "40px",
//                               width: "95%",
//                               borderRadius: "8px",
//                               marginLeft: i === 0 ? "10px" : "",
//                             }}
//                           ></div>
//                         </div>
//                       ))}
//                     </div>

//                     {/* Section title: Private Call Charge */}
//                     <div
//                       className="skeleton mb-3"
//                       style={{ height: "1px", width: "100%" }}
//                     ></div>

//                     {/* Audio, Video Inputs */}
//                     <div className="row">
//                       {[...Array(2)].map((_, i) => (
//                         <div key={i} className="col-6">
//                           <div
//                             className="skeleton mb-2"
//                             style={{
//                               height: "16px",
//                               width: "20%",
//                               marginLeft: i === 0 ? "10px" : "",
//                             }}
//                           ></div>
//                           <div
//                             className="skeleton"
//                             style={{
//                               height: "40px",
//                               width: "95%",
//                               borderRadius: "8px",
//                               marginLeft: i === 0 ? "10px" : "",
//                             }}
//                           ></div>
//                         </div>
//                       ))}
//                     </div>
//                   </>
//                 ) : (
//                   <>
//                     <p className="isfake" style={{ display: "flex" }}>
//                       <span>Random Call Charge</span>{" "}
//                       <span className="" style={{ paddingLeft: "10px" }}>
//                         <div style={{ width: "30px" }}>
//                           <img src={coin.src} height={25} width={25} />
//                         </div>
//                       </span>
//                     </p>

//                     <div style={{ padding: "0px 20px 10px" }}>
//                       <div className="row">
//                         <div className="col-4 ">
//                           <ExInput
//                             type={`number`}
//                             id={`maleRandomCallRate`}
//                             name={`maleRandomCallRate`}
//                             label={`Male`}
//                             placeholder={`Male`}
//                             errorMessage={
//                               error.maleRandomCallRate &&
//                               error.maleRandomCallRate
//                             }
//                             value={maleRandomCallRate}
//                             onChange={(e: any) => {
//                               setMaleRandomCallRate(e.target.value);
//                               if (!e.target.value) {
//                                 return setError({
//                                   ...error,
//                                   maleRandomCallRate: `Male Random Call Rate is Required !`,
//                                 });
//                               } else if (e.target.value <= 0) {
//                                 return setError({
//                                   ...error,
//                                   maleRandomCallRate: `Male Random Call Rate can not less than 0`,
//                                 });
//                               } else {
//                                 return setError({
//                                   ...error,
//                                   maleRandomCallRate: "",
//                                 });
//                               }
//                             }}
//                           />
//                         </div>

//                         <div className="col-4 ">
//                           <ExInput
//                             type={`number`}
//                             id={`femalRandomCallRate`}
//                             name={`femalRandomCallRate`}
//                             label={`Female`}
//                             placeholder={`Female`}
//                             errorMessage={
//                               error.femalRandomCallRate &&
//                               error.femalRandomCallRate
//                             }
//                             value={femalRandomCallRate}
//                             onChange={(e: any) => {
//                               setFemaleRandomCallRate(e.target.value);
//                               if (!e.target.value) {
//                                 return setError({
//                                   ...error,
//                                   femalRandomCallRate: `Female Random Call Rate is Required !`,
//                                 });
//                               } else if (e.target.value <= 0) {
//                                 return setError({
//                                   ...error,
//                                   femalRandomCallRate: `Female Random Call Rate can not less than 0`,
//                                 });
//                               } else {
//                                 return setError({
//                                   ...error,
//                                   femalRandomCallRate: "",
//                                 });
//                               }
//                             }}
//                           />
//                         </div>

//                         <div className="col-4 ">
//                           <ExInput
//                             type={`number`}
//                             id={`both`}
//                             name={`both`}
//                             label={`Both`}
//                             placeholder={`Both`}
//                             errorMessage={
//                               error.generalRadomCallRate &&
//                               error.generalRadomCallRate
//                             }
//                             value={generalRadomCallRate}
//                             onChange={(e: any) => {
//                               setGeneralRadomCallRate(e.target.value);
//                               if (!e.target.value) {
//                                 return setError({
//                                   ...error,
//                                   generalRadomCallRate: `General Radom Call Rate is Required !`,
//                                 });
//                               } else if (e.target.value <= 0) {
//                                 return setError({
//                                   ...error,
//                                   generalRadomCallRate: `General Random Call Rate can not less than 0`,
//                                 });
//                               } else {
//                                 return setError({
//                                   ...error,
//                                   generalRadomCallRate: "",
//                                 });
//                               }
//                             }}
//                           />
//                         </div>
//                       </div>

//                       <p
//                         className="isfake"
//                         style={{ display: "flex", padding: "0px" }}
//                       >
//                         <span>Private Call Charge</span>{" "}
//                         <span className="" style={{ paddingLeft: "10px" }}>
//                           <div style={{ width: "30px" }}>
//                             <img src={coin.src} height={25} width={25} />
//                           </div>
//                         </span>
//                       </p>

//                       <div className="row">
//                         <div className="col-6">
//                           <ExInput
//                             type={`text`}
//                             id={`audio`}
//                             name={`audio`}
//                             label={`Audio`}
//                             placeholder={`Audio`}
//                             errorMessage={
//                               error.audioPrivateCallRate &&
//                               error.audioPrivateCallRate
//                             }
//                             value={audioPrivateCallRate}
//                             onChange={(e: any) => {
//                               setAudioPrivateCallRate(e.target.value);
//                               if (!e.target.value) {
//                                 return setError({
//                                   ...error,
//                                   audioPrivateCallRate: `Audio Private Call Rate Is Required !`,
//                                 });
//                               } else if (e.target.value <= 0) {
//                                 return setError({
//                                   ...error,
//                                   audioPrivateCallRate: `Audio Private Call Rate can not less than 0`,
//                                 });
//                               } else {
//                                 return setError({
//                                   ...error,
//                                   audioPrivateCallRate: "",
//                                 });
//                               }
//                             }}
//                           />
//                         </div>

//                         <div className="col-6">
//                           <ExInput
//                             type={`text`}
//                             id={`video`}
//                             name={`video`}
//                             label={`Video`}
//                             placeholder={`Video`}
//                             errorMessage={
//                               error.videoPrivateCallRate &&
//                               error.videoPrivateCallRate
//                             }
//                             value={videoPrivateCallRate}
//                             onChange={(e: any) => {
//                               setVideoPrivateCallRate(e.target.value);
//                               if (!e.target.value) {
//                                 return setError({
//                                   ...error,
//                                   videoPrivateCallRate: `Video Private Call Rate Is Required !`,
//                                 });
//                               } else if (e.target.value <= 0) {
//                                 return setError({
//                                   ...error,
//                                   videoPrivateCallRate: `Video Private Call Rate can not less than 0`,
//                                 });
//                               } else {
//                                 return setError({
//                                   ...error,
//                                   videoPrivateCallRate: "",
//                                 });
//                               }
//                             }}
//                           />
//                         </div>
//                       </div>
//                     </div>
//                   </>
//                 )}
//               </div>
//             </div>



//             <div className="col-12 col-md-6 mt-3">
//               <div className="settingBoxOuter">
//                 <div>
//                   <h4 className="settingboxheader">
//                     Firebase Notification Setting
//                   </h4>
//                   <hr style={{ width: "95%", margin: "5px 9px" }} />
//                 </div>
//                 {roleSkeleton ? (
//                   <>
//                     <div
//                       className="skeleton mb-2"
//                       style={{
//                         height: "16px",
//                         width: "30%",
//                         marginLeft: "15px",
//                       }}
//                     ></div>

//                     {/* Simulated Textarea */}
//                     <div
//                       className="skeleton mb-2"
//                       style={{
//                         height: "180px",
//                         width: "98%",
//                         borderRadius: "8px",
//                         marginLeft: "auto",
//                         marginRight: "auto",
//                       }}
//                     ></div>
//                   </>
//                 ) : (
//                   <div style={{ padding: "0px 20px 10px" }}>
//                     <div className="col-12 ">
//                       <Textarea
//                         row={9}
//                         type={`text`}
//                         id={`firebaseKey`}
//                         name={`firebaseKey`}
//                         label={`Private key JSON`}
//                         placeholder={`Enter firebaseKey`}
//                         errorMessage={
//                           error.firebaseKeyText && error.firebaseKeyText
//                         }
//                         // value={firebaseKeyText}
//                         value={firebaseKeyText}
//                         onChange={(e: any) => {
//                           setFirebaseKeyText(e.target.value);
//                           if (!e.target.value) {
//                             return setError({
//                               ...error,
//                               firebaseKeyText: `Private Key Is Required`,
//                             });
//                           } else {
//                             return setError({
//                               ...error,
//                               firebaseKeyText: "",
//                             });
//                           }
//                         }}
//                       />
//                     </div>
//                   </div>
//                 )}
//               </div>
//             </div>

//             <div className="col-12 col-md-6 mt-3">
//               <div className="settingBoxOuter">
//                 <div className="settingBoxHeader d-flex justify-content-between align-items-center px-2">
//                   <h4 className="settingboxheader">Agora Setting</h4>
//                   <InfoTooltip title={"Agora"} content={agoracontent} />
//                 </div>
//                 <hr style={{ width: "95%", margin: "5px 9px" }} />
//                 {roleSkeleton ? (
//                   <>
//                     {Array.from({ length: 2 }).map((_, index) => (
//                       <div key={index} className="mb-4">
//                         {/* Label skeleton */}
//                         <div
//                           className="skeleton mb-2"
//                           style={{
//                             height: "16px",
//                             width: "30%",
//                             marginLeft: "15px",
//                           }}
//                         ></div>

//                         {/* Input skeleton */}
//                         <div
//                           className="skeleton"
//                           style={{
//                             height: "40px",
//                             width: "97%",
//                             borderRadius: "8px",
//                             marginLeft: "10px",
//                           }}
//                         ></div>
//                       </div>
//                     ))}
//                   </>
//                 ) : (
//                   <div style={{ padding: "0px 20px 10px" }}>
//                     <div className="col-12 ">
//                       <ExInput
//                         type={`text`}
//                         id={`agoraAppId`}
//                         name={`agoraAppId`}
//                         label={`Agoraapp id`}
//                         placeholder={`Agora AppId`}
//                         errorMessage={error.agoraAppId && error.agoraAppId}
//                         value={agoraAppId}
//                         onChange={(e: any) => {
//                           setAgoraAppId(e.target.value);
//                           if (!e.target.value) {
//                             return setError({
//                               ...error,
//                               agoraAppId: `AgoraappId Is Required`,
//                             });
//                           } else {
//                             return setError({
//                               ...error,
//                               agoraAppId: "",
//                             });
//                           }
//                         }}
//                       />
//                     </div>

//                     <div className="col-12 ">
//                       <ExInput
//                         type={`text`}
//                         id={`agoraAppCertificate`}
//                         name={`agoraAppCertificate`}
//                         label={`Agoraapp certificate`}
//                         placeholder={`Agoraapp certificate`}
//                         errorMessage={
//                           error.agoraAppCertificate && error.agoraAppCertificate
//                         }
//                         value={agoraAppCertificate}
//                         onChange={(e: any) => {
//                           setAgoraAppCertificate(e.target.value);
//                           if (!e.target.value) {
//                             return setError({
//                               ...error,
//                               agoraAppCertificate: `AgoraApp SignIn Is Required`,
//                             });
//                           } else {
//                             return setError({
//                               ...error,
//                               agoraAppCertificate: "",
//                             });
//                           }
//                         }}
//                       />
//                     </div>
//                   </div>
//                 )}
//               </div>
//             </div>
//             <div className="col-12 col-md-6 mt-3">
//               <div className="settingBoxOuter">
//                 <div className="settingBoxHeader">
//                   <h4 className="settingboxheader" style={{ display: "flex" }}>
//                     <span>Login Bonus Setting</span>{" "}
//                     <span className="" style={{ paddingLeft: "10px" }}>
//                       <div style={{ width: "30px" }}>
//                         <img src={coin.src} height={25} width={25} />
//                       </div>
//                     </span>
//                   </h4>

//                   <hr style={{ width: "95%", margin: "5px 9px" }} />
//                 </div>
//                 {roleSkeleton ? (
//                   <div className="mb-4">
//                     {/* Label skeleton */}
//                     <div
//                       className="skeleton mb-2"
//                       style={{
//                         height: "16px",
//                         width: "30%",
//                         marginLeft: "15px",
//                       }}
//                     ></div>

//                     {/* Input skeleton */}
//                     <div
//                       className="skeleton"
//                       style={{
//                         height: "40px",
//                         width: "97%",
//                         borderRadius: "8px",
//                         marginLeft: "10px",
//                       }}
//                     ></div>
//                   </div>
//                 ) : (
//                   <div style={{ padding: "5px 20px 10px" }}>
//                     <div className="col-12 ">
//                       <ExInput
//                         type={`text`}
//                         id={`loginBonus`}
//                         name={`loginBonus`}
//                         // label={`Login Bonus`}
//                         placeholder={`Login Bonus`}
//                         errorMessage={error.loginBonus && error.loginBonus}
//                         value={loginBonus}
//                         onChange={(e: any) => {
//                           setLoginBonus(e.target.value);
//                           if (!e.target.value) {
//                             return setError({
//                               ...error,
//                               loginBonus: `Commision Is Required`,
//                             });
//                           } else if (e.target.value <= 0) {
//                             return setError({
//                               ...error,
//                               loginBonus: `login bonus can not less than 0`,
//                             });
//                           } else {
//                             return setError({
//                               ...error,
//                               loginBonus: "",
//                             });
//                           }
//                         }}
//                       />
//                     </div>
//                   </div>
//                 )}
//               </div>
//             </div>
//           </div>
//         </form>
//       </div>
//     </>
//   );
// };

// export default AdminSetting;


import Button from "@/extra/Button";
import { ExInput, Textarea } from "@/extra/Input";
import ToggleSwitch from "@/extra/TogggleSwitch";
import {
  getDefaultCurrency,
  getSetting,
  handleSetting,
  updateSetting,
} from "@/store/settingSlice";
import { RootStore, useAppDispatch } from "@/store/store";

import { isSkeleton } from "@/utils/allSelector";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import coin from "@/assets/images/coin.png";
import InfoTooltip from "@/extra/InfoTooltip";
import { agoracontent } from "@/extra/infoContent";

interface ErrorState {
  privacyPolicyLinkText: string;
  tncText: any;
  taxText: any;
  loginBonus: any;
  firebaseKeyText: string;
  minWithdrawText: string;
  zegoAppId: string;
  agoraAppId: string;
  agoraAppCertificate: string;
  minCoinsToConvert: string;
  adminCommissionRate: string;
  maxFreeChatMessages: string;
  chatInteractionRate: string;
  maleRandomCallRate: string;
  femalRandomCallRate: string;
  generalRadomCallRate: string;
  audioPrivateCallRate: string;
  videoPrivateCallRate: string;
  openAISecretKey: string;
  openAIModel: string;
  nanoBananaSecretKey: string;
  elevenLabsSecretKey: string;
  stripePublishableKey: string;
  stripeSecretKey: string;
  razorpayId: string;
  razorpaySecretKey: string;
  flutterwaveId: string;
  paystackPublicKey: string;
  paystackSecretKey: string;
  cashfreeClientId: string;
  cashfreeClientSecret: string;
  paypalClientId: string;
  paypalSecretKey: string;
}

const AdminSetting = () => {
  const roleSkeleton = useSelector(isSkeleton);
  const { setting }: any = useSelector((state: RootStore) => state?.setting);
  const { defaultCurrency } = useSelector((state: RootStore) => state.setting);

  // State for existing fields
  const [privacyPolicyLinkText, setPrivacyPolicyLinkText] = useState<any>();
  const [tncText, setTncText] = useState<any>();
  const [loginBonus, setLoginBonus] = useState<any>(1000);
  const [firebaseKeyText, setFirebaseKeyText] = useState<any>(`{
      "type": "service_account",
      "project_id": "demo-project",
      ...
      "client_email": "firebase-adminsdk-demo@demo-project.iam.gserviceaccount.com",
      ...
    }`);
  const [minWithdrawText, setmMinWithdrawText] = useState<any>();
  const [agoraAppId, setAgoraAppId] = useState<any>("c2b63c57c5f54c199ad088be248");
  const [agoraAppCertificate, setAgoraAppCertificate] = useState<any>("214fdgb63c57c5f54c199ad088be248");
  const [minCoinsToConvert, setMinCoinsToConvert] = useState<any>(500);
  const [chatInteractionRate, setChatInteractionRate] = useState("10");
  const [maxFreeChatMessages, setMaxFreeChatMessages] = useState("1");
  const [adminCommissionRate, setAdminCommissionRate] = useState("40");

  const [maleRandomCallRate, setMaleRandomCallRate] = useState("40");
  const [femalRandomCallRate, setFemaleRandomCallRate] = useState("30");
  const [generalRadomCallRate, setGeneralRadomCallRate] = useState("50");
  const [audioPrivateCallRate, setAudioPrivateCallRate] = useState("50");
  const [videoPrivateCallRate, setVideoPrivateCallRate] = useState("60");

  // State for new fields
  const [openAISecretKey, setOpenAISecretKey] = useState<any>("");
  const [openAIModel, setOpenAIModel] = useState<any>("gpt-4o");
  const [nanoBananaSecretKey, setNanoBananaSecretKey] = useState<any>("");
  const [elevenLabsSecretKey, setElevenLabsSecretKey] = useState<any>("");
  const [stripePublishableKey, setStripePublishableKey] = useState<any>("");
  const [stripeSecretKey, setStripeSecretKey] = useState<any>("");
  const [razorpayId, setRazorpayId] = useState<any>("");
  const [razorpaySecretKey, setRazorpaySecretKey] = useState<any>("");
  const [flutterwaveId, setFlutterwaveId] = useState<any>("");
  const [paystackPublicKey, setPaystackPublicKey] = useState<any>("");
  const [paystackSecretKey, setPaystackSecretKey] = useState<any>("");
  const [cashfreeClientId, setCashfreeClientId] = useState<any>("");
  const [cashfreeClientSecret, setCashfreeClientSecret] = useState<any>("");
  const [paypalClientId, setPaypalClientId] = useState<any>("");
  const [paypalSecretKey, setPaypalSecretKey] = useState<any>("");

  // Toggle states
  const [isAppActive, setIsAppActive] = useState(false);
  const [isAutoRefreshEnabled, setIsAutoRefreshEnabled] = useState(false);
  const [isDemoData, setIsDemoData] = useState(false);
  const [openAIEnabled, setOpenAIEnabled] = useState(false);
  const [nanoBananaEnabled, setNanoBananaEnabled] = useState(false);
  const [elevenLabsEnabled, setElevenLabsEnabled] = useState(false);
  const [googlePlayEnabled, setGooglePlayEnabled] = useState(false);
  const [googlePayIosEnabled, setGooglePayIosEnabled] = useState(false);
  const [stripeEnabled, setStripeEnabled] = useState(false);
  const [stripeIosEnabled, setStripeIosEnabled] = useState(false);
  const [razorpayEnabled, setRazorpayEnabled] = useState(false);
  const [razorpayIosEnabled, setRazorpayIosEnabled] = useState(false);
  const [flutterwaveEnabled, setFlutterwaveEnabled] = useState(false);
  const [flutterwaveIosEnabled, setFlutterwaveIosEnabled] = useState(false);
  const [paystackAndroidEnabled, setPaystackAndroidEnabled] = useState(false);
  const [paystackIosEnabled, setPaystackIosEnabled] = useState(false);
  const [cashfreeAndroidEnabled, setCashfreeAndroidEnabled] = useState(false);
  const [cashfreeIosEnabled, setCashfreeIosEnabled] = useState(false);
  const [paypalAndroidEnabled, setPaypalAndroidEnabled] = useState(false);
  const [paypalIosEnabled, setPaypalIosEnabled] = useState(false);

  const [data, setData] = useState<any>();

  const [error, setError] = useState<any>({
    privacyPolicyLinkText: "",
    tncText: "",
    taxText: "",
    loginBonus: "",
    firebaseKey: "",
    minWithdrawText: "",
    geminiKey: "",
    agoraAppId: "",
    agoraAppCertificate: "",
    minCoinsToConvert: "",
    adminCommissionRate: "",
    maxFreeChatMessages: "",
    chatInteractionRate: "",
    maleRandomCallRate: "",
    femalRandomCallRate: "",
    generalRadomCallRate: "",
    audioPrivateCallRate: "",
    videoPrivateCallRate: "",
    isAutoRefreshEnabled: "",
    openAISecretKey: "",
    openAIModel: "",
    nanoBananaSecretKey: "",
    elevenLabsSecretKey: "",
    stripePublishableKey: "",
    stripeSecretKey: "",
    razorpayId: "",
    razorpaySecretKey: "",
    flutterwaveId: "",
    paystackPublicKey: "",
    paystackSecretKey: "",
    cashfreeClientId: "",
    cashfreeClientSecret: "",
    paypalClientId: "",
    paypalSecretKey: "",
  });

  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(getSetting());
  }, [dispatch]);

  useEffect(() => {
    dispatch(getDefaultCurrency());
  }, [dispatch]);

  useEffect(() => {
    setData(setting);
  }, [setting]);

  useEffect(() => {
    if (setting) {
      // Existing fields
      setPrivacyPolicyLinkText(setting?.privacyPolicyLink);
      setTncText(setting?.termsOfUsePolicyLink);
      setLoginBonus(setting?.loginBonus);
      setFirebaseKeyText(JSON.stringify(setting?.privateKey));
      setmMinWithdrawText(setting?.minWithdrawalRequestedAmount);
      setAgoraAppId(setting?.agoraAppId);
      setAgoraAppCertificate(setting?.agoraAppCertificate);
      setMinCoinsToConvert(setting?.minCoinsToConvert);
      setAdminCommissionRate(setting?.adminCommissionRate);
      setMaxFreeChatMessages(setting?.maxFreeChatMessages);
      setChatInteractionRate(setting?.chatInteractionRate);
      setMaleRandomCallRate(setting?.maleRandomCallRate);
      setFemaleRandomCallRate(setting?.femaleRandomCallRate);
      setGeneralRadomCallRate(setting?.generalRandomCallRate);
      setAudioPrivateCallRate(setting?.audioPrivateCallRate);
      setVideoPrivateCallRate(setting?.videoPrivateCallRate);
      setIsAppActive(setting?.isAppEnabled);
      setIsAutoRefreshEnabled(setting?.isAutoRefreshEnabled);
      setIsDemoData(setting?.isDemoData);

      // New AI fields
      setOpenAIEnabled(setting?.openAIEnabled);
      setOpenAISecretKey(setting?.openAISecretKey);
      setOpenAIModel(setting?.openAIModel);
      setNanoBananaEnabled(setting?.nanoBananaEnabled);
      setNanoBananaSecretKey(setting?.nanoBananaSecretKey);
      setElevenLabsEnabled(setting?.elevenLabsEnabled);
      setElevenLabsSecretKey(setting?.elevenLabsSecretKey);

      // Payment toggle states
      setGooglePlayEnabled(setting?.googlePlayEnabled);
      setGooglePayIosEnabled(setting?.googlePayIosEnabled);
      setStripeEnabled(setting?.stripeEnabled);
      setStripeIosEnabled(setting?.stripeIosEnabled);
      setStripePublishableKey(setting?.stripePublishableKey);
      setStripeSecretKey(setting?.stripeSecretKey);
      setRazorpayEnabled(setting?.razorpayEnabled);
      setRazorpayIosEnabled(setting?.razorpayIosEnabled);
      setRazorpayId(setting?.razorpayId);
      setRazorpaySecretKey(setting?.razorpaySecretKey);
      setFlutterwaveEnabled(setting?.flutterwaveEnabled);
      setFlutterwaveIosEnabled(setting?.flutterwaveIosEnabled);
      setFlutterwaveId(setting?.flutterwaveId);
      setPaystackAndroidEnabled(setting?.paystackAndroidEnabled);
      setPaystackIosEnabled(setting?.paystackIosEnabled);
      setPaystackPublicKey(setting?.paystackPublicKey);
      setPaystackSecretKey(setting?.paystackSecretKey);
      setCashfreeAndroidEnabled(setting?.cashfreeAndroidEnabled);
      setCashfreeIosEnabled(setting?.cashfreeIosEnabled);
      setCashfreeClientId(setting?.cashfreeClientId);
      setCashfreeClientSecret(setting?.cashfreeClientSecret);
      setPaypalAndroidEnabled(setting?.paypalAndroidEnabled);
      setPaypalIosEnabled(setting?.paypalIosEnabled);
      setPaypalClientId(setting?.paypalClientId);
      setPaypalSecretKey(setting?.paypalSecretKey);
    }
  }, [setting]);

  const handleSettingSwitch: any = (id: any, type: any) => {
    const payload = {
      settingId: id,
      type: type,
    };
    dispatch(handleSetting(payload));
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();

    // Validation logic here (you can expand this based on your requirements)
    let settingDataSubmit = {
      privacyPolicyLink: privacyPolicyLinkText,
      termsOfUsePolicyLink: tncText,
      loginBonus: parseInt(loginBonus),
      privateKey: firebaseKeyText,
      agoraAppId: agoraAppId,
      agoraAppCertificate: agoraAppCertificate,
      minCoinsToConvert,
      adminCommissionRate,
      maxFreeChatMessages,
      chatInteractionRate,
      audioPrivateCallRate,
      videoPrivateCallRate,
      maleRandomCallRate,
      femaleRandomCallRate: femalRandomCallRate,
      generalRandomCallRate: generalRadomCallRate,
      // New AI fields
      openAISecretKey,
      openAIModel,
      nanoBananaSecretKey,
      elevenLabsSecretKey,
      // Payment fields
      stripePublishableKey,
      stripeSecretKey,
      razorpayId,
      razorpaySecretKey,
      flutterwaveId,
      paystackPublicKey,
      paystackSecretKey,
      cashfreeClientId,
      cashfreeClientSecret,
      paypalClientId,
      paypalSecretKey,
    };

    const payload = {
      settingId: data?._id,
      settingDataSubmit,
    };

    dispatch(updateSetting(payload));
  };

  return (
    <>
      <div className="mainSetting">
        <form onSubmit={handleSubmit} id="expertForm">
          <div className="d-flex justify-content-end">
            <div className="">
              <Button
                type={`submit`}
                className={`text-light m10-left fw-bold`}
                text={`Submit`}
                style={{ backgroundColor: "#9f5aff" }}
              />
            </div>
          </div>
          <div className="settingBox row">

            {/* App Active Setting */}
            <div className="col-12 col-md-6 mt-3">
              <div className="settingBoxOuter">
                <div className="settingBoxHeader">
                  <h4 className="settingboxheader">App Active Setting</h4>
                  <hr style={{ width: "95%", margin: "5px 9px" }} />
                </div>
                <div
                  className="d-flex justify-content-between align-items-start"
                  style={{
                    paddingRight: "20px",
                  }}
                >
                  {roleSkeleton === true ? (
                    <>
                      <div
                        className="skeleton mb-4"
                        style={{
                          height: "24px",
                          width: "60%",
                          marginLeft: "15px",
                        }}
                      ></div>

                      <div
                        className="skeleton mb-4"
                        style={{
                          height: "24px",
                          width: "7%",
                          borderRadius: "20px",
                        }}
                      ></div>
                    </>
                  ) : (
                    <>
                      <p className="isfake">
                        Show app as active{" "}
                        <span className="" style={{ fontSize: "12px" }}>
                          (Enable/Disable)
                        </span>
                      </p>

                      <div>
                        <ToggleSwitch
                          onClick={() => {
                            handleSettingSwitch(setting?._id, "isAppEnabled");
                          }}
                          value={isAppActive}
                        />
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Auto Refresh Setting */}
            <div className="col-12 col-md-6 mt-3">
              <div className="settingBoxOuter">
                <div className="settingBoxHeader">
                  <h4 className="settingboxheader">
                    Screen Load Behavior Setting
                  </h4>
                  <hr style={{ width: "95%", margin: "5px 9px" }} />
                </div>
                <div
                  className="d-flex justify-content-between align-items-start"
                  style={{
                    paddingRight: "20px",
                  }}
                >
                  {roleSkeleton === true ? (
                    <>
                      <div
                        className="skeleton mb-4"
                        style={{
                          height: "24px",
                          width: "60%",
                          marginLeft: "15px",
                        }}
                      ></div>

                      <div
                        className="skeleton mb-4"
                        style={{
                          height: "24px",
                          width: "7%",
                          borderRadius: "20px",
                        }}
                      ></div>
                    </>
                  ) : (
                    <>
                      <p className="isfake">
                        Automatically reload data on screen in app{" "}
                        <span className="" style={{ fontSize: "12px" }}>
                          (Enable/Disable)
                        </span>
                      </p>

                      <div>
                        <ToggleSwitch
                          onClick={() => {
                            handleSettingSwitch(
                              setting?._id,
                              "isAutoRefreshEnabled"
                            );
                          }}
                          value={isAutoRefreshEnabled}
                        />
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Demo Data Setting */}
            <div className="col-12 col-md-6 mt-3">
              <div className="settingBoxOuter">
                <div className="settingBoxHeader">
                  <h4 className="settingboxheader">Demo Data Setting</h4>
                  <hr style={{ width: "95%", margin: "5px 9px" }} />
                </div>
                <div
                  className="d-flex justify-content-between align-items-start"
                  style={{
                    paddingRight: "20px",
                  }}
                >
                  {roleSkeleton === true ? (
                    <>
                      <div
                        className="skeleton mb-4"
                        style={{
                          height: "24px",
                          width: "60%",
                          marginLeft: "15px",
                        }}
                      ></div>

                      <div
                        className="skeleton mb-4"
                        style={{
                          height: "24px",
                          width: "7%",
                          borderRadius: "20px",
                        }}
                      ></div>
                    </>
                  ) : (
                    <>
                      <p className="isfake">
                        Enable Demo Data{" "}
                        <span className="" style={{ fontSize: "12px" }}>
                          (Enable/Disable)
                        </span>
                      </p>

                      <div>
                        <ToggleSwitch
                          onClick={() => {
                            handleSettingSwitch(setting?._id, "isDemoData");
                          }}
                          value={isDemoData}
                        />
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Coin Setting */}
            <div className="col-12 col-md-6 mt-3 ">
              <div className="settingBoxOuter">
                <div className="settingBoxHeader">
                  <h4 className="settingboxheader">Coin Setting</h4>
                  <hr style={{ width: "95%", margin: "5px 9px" }} />
                </div>
                {roleSkeleton ? (
                  <>
                    <div
                      className="row align-items-center mb-4"
                      style={{ marginLeft: "5px" }}
                    >
                      <div className="col-5">
                        <div
                          className="skeleton mb-2"
                          style={{ height: "18px", width: "80%" }}
                        ></div>
                        <div
                          className="skeleton"
                          style={{
                            height: "40px",
                            borderRadius: "8px",
                            width: "100%",
                          }}
                        ></div>
                      </div>

                      <div className="col-1 d-flex justify-content-center">
                        <div style={{ fontSize: "24px", opacity: 0.4 }}>=</div>
                      </div>

                      <div className="col-5">
                        <div
                          className="skeleton mb-2"
                          style={{ height: "18px", width: "80%" }}
                        ></div>
                        <div
                          className="skeleton"
                          style={{
                            height: "40px",
                            borderRadius: "8px",
                            width: "100%",
                          }}
                        ></div>
                      </div>
                    </div>

                    <div className="mt-2 mb-2">
                      <div
                        className="skeleton mb-2"
                        style={{
                          height: "18px",
                          width: "60%",
                          marginLeft: "10px",
                        }}
                      ></div>
                      <div
                        className="skeleton"
                        style={{
                          height: "40px",
                          width: "97%",
                          borderRadius: "8px",
                          marginLeft: "10px",
                        }}
                      ></div>
                    </div>
                  </>
                ) : (
                  <div style={{ padding: "0px 20px 10px" }}>
                    <div className="row">
                      <div className="col-6 d-flex align-items-center">
                        <ExInput
                          type={`text`}
                          id={`amount`}
                          name={`amount`}
                          label={`Amount (${defaultCurrency?.symbol})`}
                          placeholder={`Amount`}
                          errorMessage={error.agoraAppId && error.agoraAppId}
                          readOnly={true}
                          value={`1 `}
                        />
                        <span
                          className="d-block mt-4"
                          style={{
                            marginLeft: "20px",
                          }}
                        >
                          =
                        </span>
                      </div>

                      <div
                        className="col-6"
                        style={{
                          paddingLeft: "0px",
                        }}
                      >
                        <ExInput
                          type={`number`}
                          id={`coin`}
                          name={`coin`}
                          label={`Coin (how many coins for withdrawal)`}
                          placeholder={`Coin (how many coins for withdrawal)`}
                          errorMessage={
                            error.minCoinsToConvert && error.minCoinsToConvert
                          }
                          value={minCoinsToConvert}
                          onChange={(e: any) => {
                            setMinCoinsToConvert(e.target.value);
                            if (!e.target.value) {
                              return setError({
                                ...error,
                                minCoinsToConvert: `Minimum Coin For Withdrawal Is Required`,
                              });
                            } else if (e.target.value <= 0) {
                              return setError({
                                ...error,
                                minCoinsToConvert: `Minimum coin for withdrawal can not less than 0`,
                              });
                            } else {
                              return setError({
                                ...error,
                                minCoinsToConvert: "",
                              });
                            }
                          }}
                        />
                      </div>
                    </div>

                    <div className="col-12">
                      <ExInput
                        type={`number`}
                        id={`admincommissioncharge`}
                        name={`admincommissioncharge`}
                        label={`Admin Commission Charge (%)`}
                        placeholder={`Admin Commission Charge (%)`}
                        errorMessage={
                          error.adminCommissionRate && error.adminCommissionRate
                        }
                        value={adminCommissionRate}
                        onChange={(e: any) => {
                          setAdminCommissionRate(e.target.value);
                          if (!e.target.value) {
                            return setError({
                              ...error,
                              adminCommissionRate: `Admin Commission Charge is Required !`,
                            });
                          } else if (e.target.value > 100) {
                            return setError({
                              ...error,
                              adminCommissionRate: `Admin Commission Charge can not greater than 100`,
                            });
                          } else if (e.target.value <= 0) {
                            return setError({
                              ...error,
                              adminCommissionRate: `Admin Commission Charge can not less than 0`,
                            });
                          } else {
                            return setError({
                              ...error,
                              adminCommissionRate: "",
                            });
                          }
                        }}
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Chat Setting */}
            <div className="col-12 col-md-6 mt-3 ">
              <div className="settingBoxOuter">
                <div className="settingBoxHeader">
                  <h4 className="settingboxheader">Chat Setting</h4>
                  <hr style={{ width: "95%", margin: "5px 9px" }} />
                </div>
                {roleSkeleton ? (
                  <>
                    {Array.from({ length: 2 }).map((_, index) => (
                      <div key={index} className="mb-4">
                        <div
                          className="skeleton mb-3"
                          style={{
                            height: "24px",
                            width: "40%",
                            marginLeft: "15px",
                          }}
                        ></div>

                        <div
                          className="skeleton"
                          style={{
                            height: "40px",
                            width: "97%",
                            borderRadius: "8px",
                            marginLeft: "10px",
                          }}
                        ></div>
                      </div>
                    ))}
                  </>
                ) : (
                  <div style={{ padding: "0px 20px 10px" }}>
                    <div className="col-12 ">
                      <ExInput
                        type={`number`}
                        id={`maxfreechatmsg`}
                        name={`maxfreechatmsg`}
                        label={`Maximum Free Chat Message (User)`}
                        placeholder={`Maximum Free Chat Message (User)`}
                        errorMessage={
                          error.maxFreeChatMessages && error.maxFreeChatMessages
                        }
                        value={maxFreeChatMessages}
                        onChange={(e: any) => {
                          setMaxFreeChatMessages(e.target.value);
                          if (!e.target.value) {
                            return setError({
                              ...error,
                              maxFreeChatMessages: `Maximum Free Chat Message is required !`,
                            });
                          } else if (e.target.value <= 0) {
                            return setError({
                              ...error,
                              maxFreeChatMessages: `Max free chat message can not less than 0`,
                            });
                          } else {
                            return setError({
                              ...error,
                              maxFreeChatMessages: "",
                            });
                          }
                        }}
                      />
                    </div>

                    <div className="col-12 ">
                      <ExInput
                        type={`number`}
                        id={`chatInteractionRate`}
                        name={`chatInteractionRate`}
                        label={
                          <span>
                            Chat Interaction Rate{" "}
                            <img
                              src={coin.src}
                              alt="coin"
                              style={{
                                width: 20,
                                height: 20,
                                verticalAlign: "middle",
                              }}
                            />
                          </span>
                        }
                        placeholder={`Chat Interaction Rate`}
                        errorMessage={
                          error.chatInteractionRate && error.chatInteractionRate
                        }
                        value={chatInteractionRate}
                        onChange={(e: any) => {
                          setChatInteractionRate(e.target.value);
                          if (!e.target.value) {
                            return setError({
                              ...error,
                              chatInteractionRate: `Chat Interaction Rate Is Required !`,
                            });
                          } else if (e.target.value <= 0) {
                            return setError({
                              ...error,
                              chatInteractionRate: `chat interaction rate can not less than 0`,
                            });
                          } else {
                            return setError({
                              ...error,
                              chatInteractionRate: "",
                            });
                          }
                        }}
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Call Charge Setting */}
            <div className="col-12 col-md-6 mt-3 ">
              <div className="settingBoxOuter">
                <div className="settingBoxHeader">
                  <h4 className="settingboxheader">Call Charge Setting</h4>
                  <hr style={{ width: "95%", margin: "5px 9px" }} />
                </div>

                {roleSkeleton ? (
                  <>
                    <div
                      className="skeleton mb-4"
                      style={{
                        height: "24px",
                        width: "40%",
                        marginLeft: "15px",
                      }}
                    ></div>

                    <div
                      className="skeleton mb-3"
                      style={{ height: "1px", width: "100%" }}
                    ></div>

                    <div className="row mb-4">
                      {[...Array(3)].map((_, i) => (
                        <div key={i} className="col-4">
                          <div
                            className="skeleton mb-2"
                            style={{
                              height: "16px",
                              width: "20%",
                              marginLeft: i === 0 ? "10px" : "",
                            }}
                          ></div>
                          <div
                            className="skeleton"
                            style={{
                              height: "40px",
                              width: "95%",
                              borderRadius: "8px",
                              marginLeft: i === 0 ? "10px" : "",
                            }}
                          ></div>
                        </div>
                      ))}
                    </div>

                    <div
                      className="skeleton mb-3"
                      style={{ height: "1px", width: "100%" }}
                    ></div>

                    <div className="row">
                      {[...Array(2)].map((_, i) => (
                        <div key={i} className="col-6">
                          <div
                            className="skeleton mb-2"
                            style={{
                              height: "16px",
                              width: "20%",
                              marginLeft: i === 0 ? "10px" : "",
                            }}
                          ></div>
                          <div
                            className="skeleton"
                            style={{
                              height: "40px",
                              width: "95%",
                              borderRadius: "8px",
                              marginLeft: i === 0 ? "10px" : "",
                            }}
                          ></div>
                        </div>
                      ))}
                    </div>
                  </>
                ) : (
                  <>
                    <p className="isfake" style={{ display: "flex" }}>
                      <span>Random Call Charge</span>{" "}
                      <span className="" style={{ paddingLeft: "10px" }}>
                        <div style={{ width: "30px" }}>
                          <img src={coin.src} height={25} width={25} />
                        </div>
                      </span>
                    </p>

                    <div style={{ padding: "0px 20px 10px" }}>
                      <div className="row">
                        <div className="col-4 ">
                          <ExInput
                            type={`number`}
                            id={`maleRandomCallRate`}
                            name={`maleRandomCallRate`}
                            label={`Male`}
                            placeholder={`Male`}
                            errorMessage={
                              error.maleRandomCallRate &&
                              error.maleRandomCallRate
                            }
                            value={maleRandomCallRate}
                            onChange={(e: any) => {
                              setMaleRandomCallRate(e.target.value);
                              if (!e.target.value) {
                                return setError({
                                  ...error,
                                  maleRandomCallRate: `Male Random Call Rate is Required !`,
                                });
                              } else if (e.target.value <= 0) {
                                return setError({
                                  ...error,
                                  maleRandomCallRate: `Male Random Call Rate can not less than 0`,
                                });
                              } else {
                                return setError({
                                  ...error,
                                  maleRandomCallRate: "",
                                });
                              }
                            }}
                          />
                        </div>

                        <div className="col-4 ">
                          <ExInput
                            type={`number`}
                            id={`femalRandomCallRate`}
                            name={`femalRandomCallRate`}
                            label={`Female`}
                            placeholder={`Female`}
                            errorMessage={
                              error.femalRandomCallRate &&
                              error.femalRandomCallRate
                            }
                            value={femalRandomCallRate}
                            onChange={(e: any) => {
                              setFemaleRandomCallRate(e.target.value);
                              if (!e.target.value) {
                                return setError({
                                  ...error,
                                  femalRandomCallRate: `Female Random Call Rate is Required !`,
                                });
                              } else if (e.target.value <= 0) {
                                return setError({
                                  ...error,
                                  femalRandomCallRate: `Female Random Call Rate can not less than 0`,
                                });
                              } else {
                                return setError({
                                  ...error,
                                  femalRandomCallRate: "",
                                });
                              }
                            }}
                          />
                        </div>

                        <div className="col-4 ">
                          <ExInput
                            type={`number`}
                            id={`both`}
                            name={`both`}
                            label={`Both`}
                            placeholder={`Both`}
                            errorMessage={
                              error.generalRadomCallRate &&
                              error.generalRadomCallRate
                            }
                            value={generalRadomCallRate}
                            onChange={(e: any) => {
                              setGeneralRadomCallRate(e.target.value);
                              if (!e.target.value) {
                                return setError({
                                  ...error,
                                  generalRadomCallRate: `General Radom Call Rate is Required !`,
                                });
                              } else if (e.target.value <= 0) {
                                return setError({
                                  ...error,
                                  generalRadomCallRate: `General Random Call Rate can not less than 0`,
                                });
                              } else {
                                return setError({
                                  ...error,
                                  generalRadomCallRate: "",
                                });
                              }
                            }}
                          />
                        </div>
                      </div>

                      <p
                        className="isfake"
                        style={{ display: "flex", padding: "0px" }}
                      >
                        <span>Private Call Charge</span>{" "}
                        <span className="" style={{ paddingLeft: "10px" }}>
                          <div style={{ width: "30px" }}>
                            <img src={coin.src} height={25} width={25} />
                          </div>
                        </span>
                      </p>

                      <div className="row">
                        <div className="col-6">
                          <ExInput
                            type={`text`}
                            id={`audio`}
                            name={`audio`}
                            label={`Audio`}
                            placeholder={`Audio`}
                            errorMessage={
                              error.audioPrivateCallRate &&
                              error.audioPrivateCallRate
                            }
                            value={audioPrivateCallRate}
                            onChange={(e: any) => {
                              setAudioPrivateCallRate(e.target.value);
                              if (!e.target.value) {
                                return setError({
                                  ...error,
                                  audioPrivateCallRate: `Audio Private Call Rate Is Required !`,
                                });
                              } else if (e.target.value <= 0) {
                                return setError({
                                  ...error,
                                  audioPrivateCallRate: `Audio Private Call Rate can not less than 0`,
                                });
                              } else {
                                return setError({
                                  ...error,
                                  audioPrivateCallRate: "",
                                });
                              }
                            }}
                          />
                        </div>

                        <div className="col-6">
                          <ExInput
                            type={`text`}
                            id={`video`}
                            name={`video`}
                            label={`Video`}
                            placeholder={`Video`}
                            errorMessage={
                              error.videoPrivateCallRate &&
                              error.videoPrivateCallRate
                            }
                            value={videoPrivateCallRate}
                            onChange={(e: any) => {
                              setVideoPrivateCallRate(e.target.value);
                              if (!e.target.value) {
                                return setError({
                                  ...error,
                                  videoPrivateCallRate: `Video Private Call Rate Is Required !`,
                                });
                              } else if (e.target.value <= 0) {
                                return setError({
                                  ...error,
                                  videoPrivateCallRate: `Video Private Call Rate can not less than 0`,
                                });
                              } else {
                                return setError({
                                  ...error,
                                  videoPrivateCallRate: "",
                                });
                              }
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Firebase Notification Setting */}
            <div className="col-12 col-md-6 mt-3">
              <div className="settingBoxOuter">
                <div>
                  <h4 className="settingboxheader">
                    Firebase Notification Setting
                  </h4>
                  <hr style={{ width: "95%", margin: "5px 9px" }} />
                </div>
                {roleSkeleton ? (
                  <>
                    <div
                      className="skeleton mb-2"
                      style={{
                        height: "16px",
                        width: "30%",
                        marginLeft: "15px",
                      }}
                    ></div>

                    <div
                      className="skeleton mb-2"
                      style={{
                        height: "180px",
                        width: "98%",
                        borderRadius: "8px",
                        marginLeft: "auto",
                        marginRight: "auto",
                      }}
                    ></div>
                  </>
                ) : (
                  <div style={{ padding: "0px 20px 10px" }}>
                    <div className="col-12 ">
                      <Textarea
                        row={9}
                        type={`text`}
                        id={`firebaseKey`}
                        name={`firebaseKey`}
                        label={`Private key JSON`}
                        placeholder={`Enter firebaseKey`}
                        errorMessage={
                          error.firebaseKeyText && error.firebaseKeyText
                        }
                        value={firebaseKeyText}
                        onChange={(e: any) => {
                          setFirebaseKeyText(e.target.value);
                          if (!e.target.value) {
                            return setError({
                              ...error,
                              firebaseKeyText: `Private Key Is Required`,
                            });
                          } else {
                            return setError({
                              ...error,
                              firebaseKeyText: "",
                            });
                          }
                        }}
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Agora Setting */}
            <div className="col-12 col-md-6 mt-3">
              <div className="settingBoxOuter">
                <div className="settingBoxHeader d-flex justify-content-between align-items-center px-2">
                  <h4 className="settingboxheader">Agora Setting</h4>
                  <InfoTooltip title={"Agora"} content={agoracontent} />
                </div>
                <hr style={{ width: "95%", margin: "5px 9px" }} />
                {roleSkeleton ? (
                  <>
                    {Array.from({ length: 2 }).map((_, index) => (
                      <div key={index} className="mb-4">
                        <div
                          className="skeleton mb-2"
                          style={{
                            height: "16px",
                            width: "30%",
                            marginLeft: "15px",
                          }}
                        ></div>

                        <div
                          className="skeleton"
                          style={{
                            height: "40px",
                            width: "97%",
                            borderRadius: "8px",
                            marginLeft: "10px",
                          }}
                        ></div>
                      </div>
                    ))}
                  </>
                ) : (
                  <div style={{ padding: "0px 20px 10px" }}>
                    <div className="col-12 ">
                      <ExInput
                        type={`text`}
                        id={`agoraAppId`}
                        name={`agoraAppId`}
                        label={`Agoraapp id`}
                        placeholder={`Agora AppId`}
                        errorMessage={error.agoraAppId && error.agoraAppId}
                        value={agoraAppId}
                        onChange={(e: any) => {
                          setAgoraAppId(e.target.value);
                          if (!e.target.value) {
                            return setError({
                              ...error,
                              agoraAppId: `AgoraappId Is Required`,
                            });
                          } else {
                            return setError({
                              ...error,
                              agoraAppId: "",
                            });
                          }
                        }}
                      />
                    </div>

                    <div className="col-12 ">
                      <ExInput
                        type={`text`}
                        id={`agoraAppCertificate`}
                        name={`agoraAppCertificate`}
                        label={`Agoraapp certificate`}
                        placeholder={`Agoraapp certificate`}
                        errorMessage={
                          error.agoraAppCertificate && error.agoraAppCertificate
                        }
                        value={agoraAppCertificate}
                        onChange={(e: any) => {
                          setAgoraAppCertificate(e.target.value);
                          if (!e.target.value) {
                            return setError({
                              ...error,
                              agoraAppCertificate: `AgoraApp SignIn Is Required`,
                            });
                          } else {
                            return setError({
                              ...error,
                              agoraAppCertificate: "",
                            });
                          }
                        }}
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Login Bonus Setting */}
            <div className="col-12 col-md-6 mt-3">
              <div className="settingBoxOuter">
                <div className="settingBoxHeader">
                  <h4 className="settingboxheader" style={{ display: "flex" }}>
                    <span>Login Bonus Setting</span>{" "}
                    <span className="" style={{ paddingLeft: "10px" }}>
                      <div style={{ width: "30px" }}>
                        <img src={coin.src} height={25} width={25} />
                      </div>
                    </span>
                  </h4>

                  <hr style={{ width: "95%", margin: "5px 9px" }} />
                </div>
                {roleSkeleton ? (
                  <div className="mb-4">
                    <div
                      className="skeleton mb-2"
                      style={{
                        height: "16px",
                        width: "30%",
                        marginLeft: "15px",
                      }}
                    ></div>

                    <div
                      className="skeleton"
                      style={{
                        height: "40px",
                        width: "97%",
                        borderRadius: "8px",
                        marginLeft: "10px",
                      }}
                    ></div>
                  </div>
                ) : (
                  <div style={{ padding: "5px 20px 10px" }}>
                    <div className="col-12 ">
                      <ExInput
                        type={`text`}
                        id={`loginBonus`}
                        name={`loginBonus`}
                        placeholder={`Login Bonus`}
                        errorMessage={error.loginBonus && error.loginBonus}
                        value={loginBonus}
                        onChange={(e: any) => {
                          setLoginBonus(e.target.value);
                          if (!e.target.value) {
                            return setError({
                              ...error,
                              loginBonus: `Commision Is Required`,
                            });
                          } else if (e.target.value <= 0) {
                            return setError({
                              ...error,
                              loginBonus: `login bonus can not less than 0`,
                            });
                          } else {
                            return setError({
                              ...error,
                              loginBonus: "",
                            });
                          }
                        }}
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* AI Settings Section */}
            <div className="col-12 mt-3">
              <div className="settingBoxOuter">
                <div className="settingBoxHeader">
                  <h4 className="settingboxheader">AI Service Settings</h4>
                  <hr style={{ width: "95%", margin: "5px 9px" }} />
                </div>
                
                {/* OpenAI Settings */}
                <div className="row" style={{ padding: "0px 20px 10px" }}>
                  <div className="col-12 d-flex justify-content-between align-items-center mb-3">
                    <p className="isfake mb-0">OpenAI Service</p>
                    <ToggleSwitch
                      onClick={() => handleSettingSwitch(setting?._id, "openAIEnabled")}
                      value={openAIEnabled}
                    />
                  </div>
                  
                  {openAIEnabled && (
                    <>
                      <div className="col-12 col-md-6 mb-3">
                        <ExInput
                          type="text"
                          id="openAISecretKey"
                          name="openAISecretKey"
                          label="OpenAI Secret Key"
                          placeholder="Enter OpenAI Secret Key"
                          value={openAISecretKey}
                          onChange={(e: any) => setOpenAISecretKey(e.target.value)}
                        />
                      </div>
                      <div className="col-12 col-md-6 mb-3">
                        <ExInput
                          type="text"
                          id="openAIModel"
                          name="openAIModel"
                          label="OpenAI Model"
                          placeholder="Enter OpenAI Model (e.g., gpt-4o)"
                          value={openAIModel}
                          onChange={(e: any) => setOpenAIModel(e.target.value)}
                        />
                      </div>
                    </>
                  )}
                </div>

                {/* Nano Banana Settings */}
                <div className="row" style={{ padding: "0px 20px 10px" }}>
                  <div className="col-12 d-flex justify-content-between align-items-center mb-3">
                    <p className="isfake mb-0">Nano Banana Service</p>
                    <ToggleSwitch
                      onClick={() => handleSettingSwitch(setting?._id, "nanoBananaEnabled")}
                      value={nanoBananaEnabled}
                    />
                  </div>
                  
                  {nanoBananaEnabled && (
                    <div className="col-12 mb-3">
                      <ExInput
                        type="text"
                        id="nanoBananaSecretKey"
                        name="nanoBananaSecretKey"
                        label="Nano Banana API Key"
                        placeholder="Enter Nano Banana API Key"
                        value={nanoBananaSecretKey}
                        onChange={(e: any) => setNanoBananaSecretKey(e.target.value)}
                      />
                    </div>
                  )}
                </div>

                {/* Eleven Labs Settings */}
                <div className="row" style={{ padding: "0px 20px 10px" }}>
                  <div className="col-12 d-flex justify-content-between align-items-center mb-3">
                    <p className="isfake mb-0">Eleven Labs Service</p>
                    <ToggleSwitch
                      onClick={() => handleSettingSwitch(setting?._id, "elevenLabsEnabled")}
                      value={elevenLabsEnabled}
                    />
                  </div>
                  
                  {elevenLabsEnabled && (
                    <div className="col-12 mb-3">
                      <ExInput
                        type="text"
                        id="elevenLabsSecretKey"
                        name="elevenLabsSecretKey"
                        label="Eleven Labs Secret Key"
                        placeholder="Enter Eleven Labs Secret Key"
                        value={elevenLabsSecretKey}
                        onChange={(e: any) => setElevenLabsSecretKey(e.target.value)}
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Payment Gateway Settings */}
            <div className="col-12 mt-3">
              <div className="settingBoxOuter">
                <div className="settingBoxHeader">
                  <h4 className="settingboxheader">Payment Gateway Settings</h4>
                  <hr style={{ width: "95%", margin: "5px 9px" }} />
                </div>

                {/* Stripe Settings */}
                <div className="row" style={{ padding: "0px 20px 10px" }}>
                  <div className="col-12 mb-3">
                    <h6 className="mb-3">Stripe Settings</h6>
                    <div className="row mb-3">
                      <div className="col-6 d-flex justify-content-between align-items-center">
                        <p className="isfake mb-0">Android Enabled</p>
                        <ToggleSwitch
                          onClick={() => handleSettingSwitch(setting?._id, "stripeEnabled")}
                          value={stripeEnabled}
                        />
                      </div>
                      <div className="col-6 d-flex justify-content-between align-items-center">
                        <p className="isfake mb-0">iOS Enabled</p>
                        <ToggleSwitch
                          onClick={() => handleSettingSwitch(setting?._id, "stripeIosEnabled")}
                          value={stripeIosEnabled}
                        />
                      </div>
                    </div>
                    
                    {(stripeEnabled || stripeIosEnabled) && (
                      <>
                        <div className="row mb-3">
                          <div className="col-12 col-md-6">
                            <ExInput
                              type="text"
                              id="stripePublishableKey"
                              name="stripePublishableKey"
                              label="Stripe Publishable Key"
                              placeholder="Enter Stripe Publishable Key"
                              value={stripePublishableKey}
                              onChange={(e: any) => setStripePublishableKey(e.target.value)}
                            />
                          </div>
                          <div className="col-12 col-md-6">
                            <ExInput
                              type="text"
                              id="stripeSecretKey"
                              name="stripeSecretKey"
                              label="Stripe Secret Key"
                              placeholder="Enter Stripe Secret Key"
                              value={stripeSecretKey}
                              onChange={(e: any) => setStripeSecretKey(e.target.value)}
                            />
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                </div>

                {/* Razorpay Settings */}
                <div className="row" style={{ padding: "0px 20px 10px" }}>
                  <div className="col-12 mb-3">
                    <h6 className="mb-3">Razorpay Settings</h6>
                    <div className="row mb-3">
                      <div className="col-6 d-flex justify-content-between align-items-center">
                        <p className="isfake mb-0">Android Enabled</p>
                        <ToggleSwitch
                          onClick={() => handleSettingSwitch(setting?._id, "razorpayEnabled")}
                          value={razorpayEnabled}
                        />
                      </div>
                      <div className="col-6 d-flex justify-content-between align-items-center">
                        <p className="isfake mb-0">iOS Enabled</p>
                        <ToggleSwitch
                          onClick={() => handleSettingSwitch(setting?._id, "razorpayIosEnabled")}
                          value={razorpayIosEnabled}
                        />
                      </div>
                    </div>
                    
                    {(razorpayEnabled || razorpayIosEnabled) && (
                      <>
                        <div className="row mb-3">
                          <div className="col-12 col-md-6">
                            <ExInput
                              type="text"
                              id="razorpayId"
                              name="razorpayId"
                              label="Razorpay ID"
                              placeholder="Enter Razorpay ID"
                              value={razorpayId}
                              onChange={(e: any) => setRazorpayId(e.target.value)}
                            />
                          </div>
                          <div className="col-12 col-md-6">
                            <ExInput
                              type="text"
                              id="razorpaySecretKey"
                              name="razorpaySecretKey"
                              label="Razorpay Secret Key"
                              placeholder="Enter Razorpay Secret Key"
                              value={razorpaySecretKey}
                              onChange={(e: any) => setRazorpaySecretKey(e.target.value)}
                            />
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                </div>

                {/* Flutterwave Settings */}
                <div className="row" style={{ padding: "0px 20px 10px" }}>
                  <div className="col-12 mb-3">
                    <h6 className="mb-3">Flutterwave Settings</h6>
                    <div className="row mb-3">
                      <div className="col-6 d-flex justify-content-between align-items-center">
                        <p className="isfake mb-0">Android Enabled</p>
                        <ToggleSwitch
                          onClick={() => handleSettingSwitch(setting?._id, "flutterwaveEnabled")}
                          value={flutterwaveEnabled}
                        />
                      </div>
                      <div className="col-6 d-flex justify-content-between align-items-center">
                        <p className="isfake mb-0">iOS Enabled</p>
                        <ToggleSwitch
                          onClick={() => handleSettingSwitch(setting?._id, "flutterwaveIosEnabled")}
                          value={flutterwaveIosEnabled}
                        />
                      </div>
                    </div>
                    
                    {(flutterwaveEnabled || flutterwaveIosEnabled) && (
                      <div className="row mb-3">
                        <div className="col-12">
                          <ExInput
                            type="text"
                            id="flutterwaveId"
                            name="flutterwaveId"
                            label="Flutterwave ID"
                            placeholder="Enter Flutterwave ID"
                            value={flutterwaveId}
                            onChange={(e: any) => setFlutterwaveId(e.target.value)}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Paystack Settings */}
                <div className="row" style={{ padding: "0px 20px 10px" }}>
                  <div className="col-12 mb-3">
                    <h6 className="mb-3">Paystack Settings</h6>
                    <div className="row mb-3">
                      <div className="col-6 d-flex justify-content-between align-items-center">
                        <p className="isfake mb-0">Android Enabled</p>
                        <ToggleSwitch
                          onClick={() => handleSettingSwitch(setting?._id, "paystackAndroidEnabled")}
                          value={paystackAndroidEnabled}
                        />
                      </div>
                      <div className="col-6 d-flex justify-content-between align-items-center">
                        <p className="isfake mb-0">iOS Enabled</p>
                        <ToggleSwitch
                          onClick={() => handleSettingSwitch(setting?._id, "paystackIosEnabled")}
                          value={paystackIosEnabled}
                        />
                      </div>
                    </div>
                    
                    {(paystackAndroidEnabled || paystackIosEnabled) && (
                      <>
                        <div className="row mb-3">
                          <div className="col-12 col-md-6">
                            <ExInput
                              type="text"
                              id="paystackPublicKey"
                              name="paystackPublicKey"
                              label="Paystack Public Key"
                              placeholder="Enter Paystack Public Key"
                              value={paystackPublicKey}
                              onChange={(e: any) => setPaystackPublicKey(e.target.value)}
                            />
                          </div>
                          <div className="col-12 col-md-6">
                            <ExInput
                              type="text"
                              id="paystackSecretKey"
                              name="paystackSecretKey"
                              label="Paystack Secret Key"
                              placeholder="Enter Paystack Secret Key"
                              value={paystackSecretKey}
                              onChange={(e: any) => setPaystackSecretKey(e.target.value)}
                            />
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                </div>

                {/* Cashfree Settings */}
                <div className="row" style={{ padding: "0px 20px 10px" }}>
                  <div className="col-12 mb-3">
                    <h6 className="mb-3">Cashfree Settings</h6>
                    <div className="row mb-3">
                      <div className="col-6 d-flex justify-content-between align-items-center">
                        <p className="isfake mb-0">Android Enabled</p>
                        <ToggleSwitch
                          onClick={() => handleSettingSwitch(setting?._id, "cashfreeAndroidEnabled")}
                          value={cashfreeAndroidEnabled}
                        />
                      </div>
                      <div className="col-6 d-flex justify-content-between align-items-center">
                        <p className="isfake mb-0">iOS Enabled</p>
                        <ToggleSwitch
                          onClick={() => handleSettingSwitch(setting?._id, "cashfreeIosEnabled")}
                          value={cashfreeIosEnabled}
                        />
                      </div>
                    </div>
                    
                    {(cashfreeAndroidEnabled || cashfreeIosEnabled) && (
                      <>
                        <div className="row mb-3">
                          <div className="col-12 col-md-6">
                            <ExInput
                              type="text"
                              id="cashfreeClientId"
                              name="cashfreeClientId"
                              label="Cashfree Client ID"
                              placeholder="Enter Cashfree Client ID"
                              value={cashfreeClientId}
                              onChange={(e: any) => setCashfreeClientId(e.target.value)}
                            />
                          </div>
                          <div className="col-12 col-md-6">
                            <ExInput
                              type="text"
                              id="cashfreeClientSecret"
                              name="cashfreeClientSecret"
                              label="Cashfree Client Secret"
                              placeholder="Enter Cashfree Client Secret"
                              value={cashfreeClientSecret}
                              onChange={(e: any) => setCashfreeClientSecret(e.target.value)}
                            />
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                </div>

                {/* PayPal Settings */}
                <div className="row" style={{ padding: "0px 20px 10px" }}>
                  <div className="col-12 mb-3">
                    <h6 className="mb-3">PayPal Settings</h6>
                    <div className="row mb-3">
                      <div className="col-6 d-flex justify-content-between align-items-center">
                        <p className="isfake mb-0">Android Enabled</p>
                        <ToggleSwitch
                          onClick={() => handleSettingSwitch(setting?._id, "paypalAndroidEnabled")}
                          value={paypalAndroidEnabled}
                        />
                      </div>
                      <div className="col-6 d-flex justify-content-between align-items-center">
                        <p className="isfake mb-0">iOS Enabled</p>
                        <ToggleSwitch
                          onClick={() => handleSettingSwitch(setting?._id, "paypalIosEnabled")}
                          value={paypalIosEnabled}
                        />
                      </div>
                    </div>
                    
                    {(paypalAndroidEnabled || paypalIosEnabled) && (
                      <>
                        <div className="row mb-3">
                          <div className="col-12 col-md-6">
                            <ExInput
                              type="text"
                              id="paypalClientId"
                              name="paypalClientId"
                              label="PayPal Client ID"
                              placeholder="Enter PayPal Client ID"
                              value={paypalClientId}
                              onChange={(e: any) => setPaypalClientId(e.target.value)}
                            />
                          </div>
                          <div className="col-12 col-md-6">
                            <ExInput
                              type="text"
                              id="paypalSecretKey"
                              name="paypalSecretKey"
                              label="PayPal Secret Key"
                              placeholder="Enter PayPal Secret Key"
                              value={paypalSecretKey}
                              onChange={(e: any) => setPaypalSecretKey(e.target.value)}
                            />
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                </div>

                {/* Google Play Settings */}
                <div className="row" style={{ padding: "0px 20px 10px" }}>
                  <div className="col-12 mb-3">
                    <h6 className="mb-3">Google Play Settings</h6>
                    <div className="row mb-3">
                      <div className="col-6 d-flex justify-content-between align-items-center">
                        <p className="isfake mb-0">Android Enabled</p>
                        <ToggleSwitch
                          onClick={() => handleSettingSwitch(setting?._id, "googlePlayEnabled")}
                          value={googlePlayEnabled}
                        />
                      </div>
                      <div className="col-6 d-flex justify-content-between align-items-center">
                        <p className="isfake mb-0">iOS Enabled</p>
                        <ToggleSwitch
                          onClick={() => handleSettingSwitch(setting?._id, "googlePayIosEnabled")}
                          value={googlePayIosEnabled}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Policy Links */}
            <div className="col-12 col-md-6 mt-3">
              <div className="settingBoxOuter">
                <div className="settingBoxHeader">
                  <h4 className="settingboxheader">Policy Links</h4>
                  <hr style={{ width: "95%", margin: "5px 9px" }} />
                </div>
                <div style={{ padding: "0px 20px 10px" }}>
                  <div className="col-12 mb-3">
                    <ExInput
                      type="text"
                      id="privacyPolicyLink"
                      name="privacyPolicyLink"
                      label="Privacy Policy Link"
                      placeholder="Enter Privacy Policy Link"
                      value={privacyPolicyLinkText}
                      onChange={(e: any) => setPrivacyPolicyLinkText(e.target.value)}
                    />
                  </div>
                  <div className="col-12">
                    <ExInput
                      type="text"
                      id="tncText"
                      name="tncText"
                      label="Terms and Conditions Link"
                      placeholder="Enter Terms and Conditions Link"
                      value={tncText}
                      onChange={(e: any) => setTncText(e.target.value)}
                    />
                  </div>
                </div>
              </div>
            </div>

          </div>
        </form>
      </div>
    </>
  );
};

export default AdminSetting;