import React, { useState, useEffect, useRef } from "react";
import {
  Video,
  VideoOff,
  Mic,
  MicOff,
  Eye,
  Send,
  LogOut,
  Play,
  Square,
  User,
  Store,
  Gavel,
  Plus,
  Minus,
  Package,
  Check,
  X,
  XIcon,
} from "lucide-react";
import Confetti from "react-confetti";
import useWindowSize from "./useWindowSize";
import wireless from "../assets/W-headphone.jpg";
import casee from "../assets/hard_wooden_phone_case_1024x1024.webp";
import speakerr from "../assets/speaker.jpeg";

// TypeScript interfaces
interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  stock: number;
}

interface Message {
  id: number;
  user: string;
  text: string;
  time: string;
  type: "chat" | "bid" | "sale" | "notification";
  bidId?: number;
}

interface Bid {
  id: number;
  productId: number;
  productName: string;
  amount: number;
  bidder: string;
  time: string;
  status: "pending" | "accepted" | "declined";
}

interface Sale {
  id: number;
  productId: number;
  productName: string;
  amount: number;
  buyer: string;
  time: string;
}

interface LiveStream {
  id: number;
  seller: string;
  viewers: number;
  title: string;
  isLive: boolean;
}

interface RandomComment {
  user: string;
  comments: string[];
}

// Confetti Co

// Camera Component
const CameraView: React.FC<{
  isEnabled: boolean;
  isLive: boolean;
  viewers: number;
}> = ({ isEnabled, isLive, viewers }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);

  useEffect(() => {
    if (isEnabled) {
      navigator.mediaDevices
        .getUserMedia({ video: true, audio: false })
        .then((mediaStream) => {
          setStream(mediaStream);
          if (videoRef.current) {
            videoRef.current.srcObject = mediaStream;
          }
        })
        .catch((err) => {
          console.error("Error accessing camera:", err);
        });
    } else {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
        setStream(null);
      }
    }

    return () => {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, [isEnabled]);

  return (
    <div className="bg-black rounded-lg aspect-video flex items-center justify-center relative  h-[200px] w-full overflow-hidden">
      {isEnabled ? (
        <>
          <video
            ref={videoRef}
            autoPlay
            muted
            className="w-full h-full object-cover"
          />
          {isLive && (
            <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center space-x-1">
              <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
              <span>LIVE</span>
            </div>
          )}
          <div className="absolute top-4 right-4 flex items-center space-x-1 bg-black/50 text-white px-2 py-1 rounded">
            <Eye className="w-4 h-4" />
            <span>{viewers}</span>
          </div>
        </>
      ) : (
        <div className="text-gray-400 text-center">
          <VideoOff className="w-12 h-12 mx-auto mb-2" />
          <p>Camera Off</p>
        </div>
      )}
    </div>
  );
};

const Preview: React.FC = () => {
  // State with proper TypeScript types
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [userType, setUserType] = useState<string>("");
  const [isLive, setIsLive] = useState<boolean>(false);
  const [videoEnabled, setVideoEnabled] = useState<boolean>(false);
  const [audioEnabled, setAudioEnabled] = useState<boolean>(false);
  const [viewers, setViewers] = useState<number>(0);
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState<string>("");
  const [currentProduct, setCurrentProduct] = useState<Product | null>(null);
  const [bidAmount, setBidAmount] = useState<number>(0);
  const [bids, setBids] = useState<Bid[]>([]);
  const [sales, setSales] = useState<Sale[]>([]);
  const [showConfetti, setShowConfetti] = useState<boolean>(false);
  const [bidClicked, setBidClicked] = useState(false);
  const { width, height } = useWindowSize();

  // Refs for auto-scrolling
  const sellerChatRef = useRef<HTMLDivElement>(null);
  const buyerChatRef = useRef<HTMLDivElement>(null);

  // Mock data
  const products: Product[] = [
    {
      id: 1,
      name: "Wireless Headphones",
      price: 25000,
      image: wireless,
      stock: 15,
    },
    {
      id: 2,
      name: "Smartphone Case",
      price: 8000,
      image: casee,
      stock: 30,
    },
    {
      id: 3,
      name: "Bluetooth Speaker",
      price: 15000,
      image: speakerr,
      stock: 8,
    },
  ];

  const liveStreams: LiveStream[] = [
    {
      id: 1,
      seller: "Tobi's Hub",
      viewers: 342,
      title: "Latest Gadgets",
      isLive: true,
    },
    {
      id: 2,
      seller: "Jay's Fashion Store",
      viewers: 128,
      title: "AD Summer Collection",
      isLive: true,
    },
    {
      id: 3,
      seller: "Vee Home Decor",
      viewers: 89,
      title: "Living Room Setup",
      isLive: false,
    },
  ];

  const randomComments: RandomComment[] = [
    {
      user: "Ade",
      comments: [
        "This looks sleek! 🔥",
        "Nice quality!",
        "How much is shipping?",
        "Love this color!",
        "Amazing product!",
      ],
    },
    {
      user: "Tomiwa",
      comments: [
        "This is cool! 😍",
        "Great price!",
        "When will you restock?",
        "I want this!",
        "Fire product! 🔥",
      ],
    },
    {
      user: "Kemi",
      comments: [
        "Beautiful! ❤️",
        "I need this!",
        "Perfect for me!",
        "Wow, impressive!",
        "Take my money! 💰",
      ],
    },
    {
      user: "Bola",
      comments: [
        "Fantastic!",
        "Good deal!",
        "I want two!",
        "Looks durable!",
        "Quality stuff! 👌",
      ],
    },
    {
      user: "Seun",
      comments: [
        "Fire! 🔥",
        "This is dope!",
        "Top quality!",
        "I'm buying!",
        "Sick product! 🚀",
      ],
    },
  ];

  // Auto-scroll effect
  useEffect(() => {
    if (sellerChatRef.current) {
      sellerChatRef.current.scrollTop = sellerChatRef.current.scrollHeight;
    }
    if (buyerChatRef.current) {
      buyerChatRef.current.scrollTop = buyerChatRef.current.scrollHeight;
    }
  }, [messages]);

  // Set initial bid amount when product is showcased
  useEffect(() => {
    if (currentProduct) {
      setBidAmount(currentProduct.price);
    }
  }, [currentProduct]);

  // Simulate viewer count increase
  useEffect(() => {
    if (isLive) {
      const interval = setInterval(() => {
        setViewers((prev) => prev + Math.floor(Math.random() * 3));
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [isLive]);

  // Simulate random comments when live
  useEffect(() => {
    if (isLive) {
      const interval = setInterval(() => {
        const randomUser =
          randomComments[Math.floor(Math.random() * randomComments.length)];
        const randomComment =
          randomUser.comments[
            Math.floor(Math.random() * randomUser.comments.length)
          ];

        const message: Message = {
          id: Date.now() + Math.random(),
          user: randomUser.user,
          text: randomComment,
          time: new Date().toLocaleTimeString(),
          type: "chat",
        };
        setMessages((prev) => [...prev, message]);
      }, Math.random() * 3000 + 2000);

      return () => clearInterval(interval);
    }
  }, [isLive]);

  const handleAuth = (type: string): void => {
    setUserType(type);
    setIsAuthenticated(true);
    const welcomeMessage: Message = {
      id: Date.now(),
      user: type === "seller" ? "Tobi's Hub (Seller)" : "Antimony codes",
      text:
        type === "seller" ? "Welcome to my stream! 👋" : "Hello everyone! 👋",
      time: new Date().toLocaleTimeString(),
      type: "chat",
    };
    setMessages([welcomeMessage]);
  };

  const handleStartLive = (): void => {
    setIsLive(true);
    setVideoEnabled(true);
    setAudioEnabled(true);
    setViewers(5);

    const liveMessage: Message = {
      id: Date.now(),
      user: "Tobi's Hub (Seller)",
      text: "🔴 We are now LIVE! Welcome everyone!",
      time: new Date().toLocaleTimeString(),
      type: "chat",
    };
    setMessages((prev) => [...prev, liveMessage]);
  };

  const handleStopLive = (): void => {
    setIsLive(false);
    setVideoEnabled(false);
    setAudioEnabled(false);
    setViewers(0);
  };

  const handleSendMessage = (): void => {
    if (newMessage.trim()) {
      const message: Message = {
        id: Date.now(),
        user: userType === "seller" ? "Tobi's Hub (Seller)" : "Antimony codes",
        text: newMessage,
        time: new Date().toLocaleTimeString(),
        type: "chat",
      };
      setMessages((prev) => [...prev, message]);
      setNewMessage("");
    }
  };

  const handleSubmitBid = (): void => {
    if (bidAmount > 0 && currentProduct) {
      const newBid: Bid = {
        id: Date.now(),
        productId: currentProduct.id,
        productName: currentProduct.name,
        amount: bidAmount,
        bidder: "Antimony codes",
        time: new Date().toLocaleTimeString(),
        status: "pending",
      };

      setBids((prevBids) => [...prevBids, newBid]);

      const bidMessage: Message = {
        id: Date.now() + 1,
        user: "Antimony codes",
        text: `💰 Just placed a bid of ₦${bidAmount.toLocaleString()} for ${
          currentProduct.name
        }!`,
        time: new Date().toLocaleTimeString(),
        type: "bid",
        bidId: newBid.id,
      };
      setBidClicked(false);
      setMessages((prev) => [...prev, bidMessage]);
    }
  };

  const handleBidResponse = (
    bidId: number,
    action: "accept" | "decline"
  ): void => {
    setBids((prevBids) =>
      prevBids.map((bid) =>
        bid.id === bidId
          ? { ...bid, status: action === "accept" ? "accepted" : "declined" }
          : bid
      )
    );

    const bid = bids.find((b) => b.id === bidId);
    if (!bid) return;

    if (action === "accept") {
      // Show confetti
      setShowConfetti(true);

      // Add to sales
      const newSale: Sale = {
        id: Date.now(),
        productId: bid.productId,
        productName: bid.productName,
        amount: bid.amount,
        buyer: bid.bidder,
        time: new Date().toLocaleTimeString(),
      };
      setSales((prevSales) => [...prevSales, newSale]);

      // Update product stock
      setCurrentProduct((prev) =>
        prev ? { ...prev, stock: prev.stock - 1 } : null
      );

      // Add success message
      const successMessage: Message = {
        id: Date.now(),
        user: "System",
        text: `🎉 Bid accepted! ${
          bid.bidder
        }'s bid of ₦${bid.amount.toLocaleString()} for ${
          bid.productName
        } has been accepted!`,
        time: new Date().toLocaleTimeString(),
        type: "notification",
      };
      setMessages((prev) => [...prev, successMessage]);
    } else {
      // Add decline message
      const declineMessage: Message = {
        id: Date.now(),
        user: "System",
        text: `❌ Bid declined. ${
          bid.bidder
        }'s bid of ₦${bid.amount.toLocaleString()} for ${
          bid.productName
        } was not accepted.`,
        time: new Date().toLocaleTimeString(),
        type: "notification",
      };
      setMessages((prev) => [...prev, declineMessage]);
    }
  };

  const handleBuyNow = (): void => {
    if (currentProduct) {
      const newSale: Sale = {
        id: Date.now(),
        productId: currentProduct.id,
        productName: currentProduct.name,
        amount: currentProduct.price,
        buyer: "Antimony codes",
        time: new Date().toLocaleTimeString(),
      };

      setSales((prevSales) => [...prevSales, newSale]);
      setShowConfetti(true);
      //   Confetti();

      const saleMessage: Message = {
        id: Date.now() + 1,
        user: "Antimony codes",
        text: `🎉 Just bought ${
          currentProduct.name
        } for ₦${currentProduct.price.toLocaleString()}! 🛒`,
        time: new Date().toLocaleTimeString(),
        type: "sale",
      };

      setMessages((prev) => [...prev, saleMessage]);
      setCurrentProduct((prev) =>
        prev ? { ...prev, stock: prev.stock - 1 } : null
      );
    }
  };

  const handleShowcaseProduct = (product: Product): void => {
    setCurrentProduct(product);

    const showcaseMessage: Message = {
      id: Date.now(),
      user: "Tobi's Hub (Seller)",
      text: `📢 Now showcasing: ${
        product.name
      } - ₦${product.price.toLocaleString()}`,
      time: new Date().toLocaleTimeString(),
      type: "chat",
    };
    setMessages((prev) => [...prev, showcaseMessage]);
  };

  const handleJoinStream = (streamId: number): void => {
    setViewers((prev) => prev + 1);
    const joinMessage: Message = {
      id: Date.now(),
      user: "Antimony codes",
      text: "👋 Just joined the stream!",
      time: new Date().toLocaleTimeString(),
      type: "chat",
    };
    console.log(streamId);
    setMessages((prev) => [...prev, joinMessage]);
  };

  //   const createConfetti = () => {
  //     const container = document.createElement("div");
  //     container.classList.add("fixed", "inset-0", "pointer-events-none", "z-40");
  //     document.body.appendChild(container);

  //     for (let i = 0; i < 100; i++) {
  //       const confetti = document.createElement("div");
  //       confetti.classList.add(
  //         "absolute",
  //         "w-2",
  //         "h-2",
  //         "rounded-full",
  //         "confetti-fall"
  //       );

  //       const colors = ["#ff6b6b", "#4ecdc4", "#45b7d1", "#f9d56e", "#ff9ff3"];
  //       confetti.style.backgroundColor =
  //         colors[Math.floor(Math.random() * colors.length)];

  //       confetti.style.left = `${Math.random() * 100}%`;
  //       confetti.style.animationDelay = `${Math.random() * 3}s`;
  //       container.appendChild(confetti);
  //     }

  //     setTimeout(() => {
  //       document.body.removeChild(container);
  //     }, 9000);
  //   };

  //   useEffect(() => {
  //     createConfetti();
  //   }, []);

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-white flex">
        <div className="flex-1 bg-gray-50 flex flex-col items-center justify-center p-8 border-r border-gray-300">
          <div className="max-w-md w-full">
            <div className="text-center mb-8">
              <Store className="w-16 h-16 text-green-500 mx-auto mb-4" />
              <h2 className="text-3xl font-bold mb-2">Seller Dashboard</h2>
              <p className="text-gray-600">
                Start live streaming and sell your products
              </p>
            </div>
            <button
              onClick={() => handleAuth("seller")}
              className="w-full bg-brand-400 text-white py-4 px-6 rounded-lg text-lg font-semibold hover:bg-brand-300 transition-colors"
            >
              Sign In as Seller
            </button>
          </div>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center p-8">
          <div className="max-w-md w-full">
            <div className="text-center mb-8">
              <User className="w-16 h-16 text-green-500 mx-auto mb-4" />
              <h2 className="text-3xl font-bold mb-2">Buyer Dashboard</h2>
              <p className="text-gray-600">
                Join live streams and shop amazing products
              </p>
            </div>
            <button
              onClick={() => handleAuth("buyer")}
              className="w-full bg-brand-400 text-white py-4 px-6 rounded-lg text-lg font-semibold hover:bg-brand-300 transition-colors"
            >
              Sign In as Buyer
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* <Confetti show={showConfetti} onComplete={() => setShowConfetti(false)} /> */}

      {showConfetti && (
        <Confetti
          width={width}
          height={height}
          numberOfPieces={200}
          recycle={false}
          //   run={false}
        />
      )}

      <div className="min-h-screen bg-white flex">
        {/* Seller Side */}
        <div className="flex-1 flex flex-col border-r border-gray-300 h-screen ">
          <div className="bg-gray-50 p-4 border-b border-gray-300 flex items-center justify-between ">
            <div className="flex items-center space-x-3">
              <Store className="w-8 h-8 text-green-500" />
              <div>
                <h2 className="font-bold text-lg">Seller Dashboard</h2>
                <p className="text-sm text-gray-600">Tobi's Hub</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm font-semibold">
                  ₦
                  {sales
                    .reduce((sum, sale) => sum + sale.amount, 0)
                    .toLocaleString()}
                </p>
                <p className="text-xs text-gray-500">Today's Sales</p>
              </div>
              <button
                onClick={() => setIsAuthenticated(false)}
                className="p-2 hover:bg-gray-200 rounded-lg"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="w-full flex bg-secondary">
            <div className="p-4  w-fit">
              <CameraView
                isEnabled={videoEnabled}
                isLive={isLive}
                viewers={viewers}
              />

              <div className="flex items-center justify-center space-x-4 mt-4 ">
                <button
                  onClick={() => setVideoEnabled(!videoEnabled)}
                  className={`p-3 rounded-full ${
                    videoEnabled ? "bg-brand-400 text-white" : "bg-gray-200"
                  }`}
                >
                  {videoEnabled ? (
                    <Video className="w-5 h-5" />
                  ) : (
                    <VideoOff className="w-5 h-5" />
                  )}
                </button>
                <button
                  onClick={() => setAudioEnabled(!audioEnabled)}
                  className={`p-3 rounded-full ${
                    audioEnabled ? "bg-brand-400 text-white" : "bg-gray-200"
                  }`}
                >
                  {audioEnabled ? (
                    <Mic className="w-5 h-5" />
                  ) : (
                    <MicOff className="w-5 h-5" />
                  )}
                </button>
                {!isLive ? (
                  <button
                    onClick={handleStartLive}
                    className="bg-brand-600 text-white px-6 py-3 rounded-lg font-semibold flex items-center space-x-2  transition-colors"
                  >
                    <Play className="w-5 h-5" />
                    <span>Go Live</span>
                  </button>
                ) : (
                  <button
                    onClick={handleStopLive}
                    className="bg-red-500 text-white px-6 py-3 rounded-lg font-semibold flex items-center space-x-2 transition-colors"
                  >
                    <Square className="w-5 h-5" />
                    <span>Stop Live</span>
                  </button>
                )}
              </div>
              {/*  */}
            </div>
            <div className="w-full h-full bg-secondary">
              {bids.filter((bid) => bid.status === "pending").length > 0 && (
                <div className="mb-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
                  <h4 className="font-semibold text-brand-600 mb-2 flex items-center space-x-2">
                    <Gavel className="w-4 h-4" />
                    <span>
                      Pending Bids (
                      {bids.filter((bid) => bid.status === "pending").length})
                    </span>
                  </h4>
                  <div className="space-y-2">
                    {bids
                      .filter((bid) => bid.status === "pending")
                      .slice(-3)
                      .map((bid) => (
                        <div
                          key={bid.id}
                          className="flex items-center justify-between bg-white p-2 rounded text-sm"
                        >
                          <div>
                            <span className="font-semibold">{bid.bidder}</span>
                            <span className="text-gray-600 ml-2">
                              ₦{bid.amount.toLocaleString()}
                            </span>
                            <div className="text-xs text-gray-500">
                              {bid.productName}
                            </div>
                          </div>
                          <div className="flex space-x-2">
                            <button
                              onClick={() =>
                                handleBidResponse(bid.id, "accept")
                              }
                              className="bg-brand-400 text-white px-2 py-1 rounded text-xs hover:bg-brand-300 flex items-center space-x-1"
                            >
                              <Check className="w-3 h-3" />
                              <span>Accept</span>
                            </button>
                            <button
                              onClick={() =>
                                handleBidResponse(bid.id, "decline")
                              }
                              className="bg-red-500 text-white px-2 py-1 rounded text-xs hover:bg-red-600 flex items-center space-x-1"
                            >
                              <X className="w-3 h-3" />
                              <span>Decline</span>
                            </button>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              )}

              {sales.length > 0 && (
                <div className="mb-4 p-3 bg-secondary rounded-lg border border-green-200">
                  <h4 className="font-semibold text-green-800 mb-2 flex items-center space-x-2">
                    <Package className="w-4 h-4" />
                    <span>Recent Sales ({sales.length})</span>
                  </h4>
                  <div className="space-y-2">
                    {sales.slice(-3).map((sale) => (
                      <div
                        key={sale.id}
                        className="flex items-center justify-between bg-white p-2 rounded text-sm"
                      >
                        <div>
                          <span className="font-semibold">{sale.buyer}</span>
                          <span className="text-gray-600 ml-2">
                            {sale.productName}
                          </span>
                        </div>
                        <span className="font-bold text-green-600">
                          ₦{sale.amount.toLocaleString()}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
          {/*  */}
          <div className=" bg-gary-00  h-screen overflow-y-scroll">
            <div className="flex-1 p-4 ">
              <h3 className="font-bold text-lg mb-4">Your Products</h3>
              <div className="space-y-3">
                {products.map((product) => (
                  <div
                    key={product.id}
                    className="bg-gray-50 p-4 rounded-lg flex items-center justify-between"
                  >
                    <div className="flex items-center space-x-3">
                      {/* <div className="text-3xl">{product.image}</div> */}
                      <img className=" w-24" src={product.image} alt="" />
                      <div>
                        <h4 className="font-semibold">{product.name}</h4>
                        <p className="text-sm text-gray-600">
                          ₦{product.price.toLocaleString()}
                        </p>
                        <p className="text-sm text-gray-500">
                          Stock:{" "}
                          {product.id === currentProduct?.id
                            ? currentProduct.stock
                            : product.stock}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => handleShowcaseProduct(product)}
                      className="bg-brand-400 text-white px-4 py-2 rounded-lg text-sm hover:bg-brand-300 transition-colors"
                    >
                      Showcase
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-gray-300 p-4 h-64 flex flex-col ">
              <h4 className="font-semibold mb-3">
                Live Chat ({messages.length})
              </h4>
              <div
                ref={sellerChatRef}
                className="flex-1 bg-gray-50 rounded-lg p-3 overflow-y-auto mb-3"
              >
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`mb-2 ${
                      msg.type === "bid"
                        ? "bg-blue-100 p-2 rounded border-l-4 border-blue-500"
                        : msg.type === "sale"
                        ? "bg-green-100 p-2 rounded border-l-4 border-green-500"
                        : msg.type === "notification"
                        ? "bg-yellow-100 p-2 rounded border-l-4 border-yellow-500"
                        : ""
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`font-semibold text-sm ${
                          msg.type === "bid"
                            ? "text-blue-600"
                            : msg.type === "sale"
                            ? "text-green-600"
                            : msg.type === "notification"
                            ? "text-yellow-600"
                            : "text-gray-700"
                        }`}
                      >
                        {msg.user}
                      </span>
                      <span className="text-xs text-gray-400">{msg.time}</span>
                    </div>
                    <span className="text-sm block mt-1">{msg.text}</span>
                  </div>
                ))}
              </div>
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                  placeholder="Type a message..."
                  className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm"
                />
                <button
                  onClick={handleSendMessage}
                  className="bg-brand-400 text-white p-2 rounded-lg"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
          {/*  */}
        </div>

        {/* Buyer Side */}
        <div className="flex-1 flex flex-col  h-screen">
          <div className="bg-gray-50 p-4 border-b  border-gray-300 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <User className="w-8 h-8 text-green-500" />
              <div>
                <h2 className="font-bold text-lg">Buyer Dashboard</h2>
                <p className="text-sm text-gray-600">Antimony codes</p>
              </div>
            </div>
            <button
              onClick={() => setIsAuthenticated(false)}
              className="p-2 hover:bg-gray-200 rounded-lg"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>

          {/* Live Stream View for Buyer */}
          <div className="  bg-secondary flex w-full ">
            <div>
              {isLive && (
                <div className="p-4 bg-secondary ">
                  <h3 className="font-bold text-lg mb-2">Live Stream</h3>
                  <CameraView
                    isEnabled={videoEnabled}
                    isLive={isLive}
                    viewers={viewers}
                  />
                </div>
              )}
            </div>
            <div>
              {currentProduct ? (
                <div className="p-4 border-t border-gray-300">
                  <h3 className="font-bold text-lg mb-4">Featured Product</h3>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex items-center space-x-4 mb-4">
                      <img
                        className=" w-24"
                        src={currentProduct.image}
                        alt=""
                      />

                      {/* <div className="text-6xl">{.image}</div> */}
                      <div className="flex-1">
                        <h4 className="font-bold text-xl">
                          {currentProduct.name}
                        </h4>
                        <p className="text-2xl text-green-600 font-bold">
                          ₦{currentProduct.price.toLocaleString()}
                        </p>
                        <p className="text-sm text-gray-600">
                          Only {currentProduct.stock} left in stock!
                        </p>
                      </div>
                    </div>

                    <div className="flex space-x-3 mb-4">
                      <button
                        onClick={handleBuyNow}
                        className="flex-1 bg-brand-400 text-white py-3 rounded-lg font-semibold hover:bg-brand-300 transition-colors flex items-center justify-center space-x-2"
                      >
                        <span>Buy Now</span>
                      </button>
                      <button
                        onClick={() => setBidClicked(true)}
                        className="flex-1 bg-brand-600 text-white py-3 rounded-lg font-semibold hover:bg-brand-600/80 transition-colors flex items-center justify-center space-x-2"
                      >
                        Make Bid
                      </button>
                    </div>

                    {bidClicked && (
                      <div className="fixed inset-0 h-full left-[50%] z-[99999] flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
                        <div className="bg-white rounded-lg shadow-xl w-[50%] p-6  flex flex-col outline-none h-fit relative">
                          <div className=" absolute top-2 right-2">
                            <XIcon onClick={() => setBidClicked(false)} />
                          </div>
                          <h5 className="font-semibold mb-3 flex items-center space-x-2">
                            <Gavel className="w-5 h-5" />
                            <span>Place a Bid</span>
                          </h5>
                          <div className="flex items-center space-x-3">
                            <button
                              onClick={() =>
                                setBidAmount(Math.max(1000, bidAmount - 1000))
                              }
                              className="p-2 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors"
                            >
                              <Minus className="w-4 h-4" />
                            </button>
                            <div className="flex-1 text-center">
                              <p className="text-lg font-bold">
                                ₦{bidAmount.toLocaleString()}
                              </p>
                            </div>
                            <button
                              onClick={() => setBidAmount(bidAmount + 1000)}
                              className="p-2 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>
                          <button
                            onClick={handleSubmitBid}
                            className="w-full mt-3 bg-brand-400 text-white py-2 rounded-lg font-semibold hover:bg-brand-300/80 transition-colors"
                          >
                            Submit Bid - ₦{bidAmount.toLocaleString()}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="p-4 w-full  flex-1 flex items-center justify-center h-[300px]">
                  <div className="text-center text-gray-500">
                    <Package className="w-16 h-16 mx-auto mb-4 opacity-50" />
                    <p className="text-lg">No product being showcased</p>
                  </div>
                </div>
              )}
            </div>
          </div>
          <div className=" h-screen overflow-y-scroll">
            <div className="p-4 bg-gray-50">
              <h3 className="font-bold text-lg mb-4">Live Streams</h3>
              <div className="space-y-3">
                {liveStreams.map((stream) => (
                  <div
                    key={stream.id}
                    className="bg-white p-4 rounded-lg flex items-center justify-between border border-gray-300"
                  >
                    <div>
                      <h4 className="font-semibold">{stream.title}</h4>
                      <p className="text-sm text-gray-600">{stream.seller}</p>
                      <div className="flex items-center space-x-4 mt-2">
                        <span className="flex items-center space-x-1 text-sm text-gray-500">
                          <Eye className="w-4 h-4" />
                          <span>{stream.viewers}</span>
                        </span>
                        {stream.isLive && (
                          <span className="bg-red-500 text-white px-2 py-1 rounded text-xs flex items-center space-x-1">
                            <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                            <span>LIVE</span>
                          </span>
                        )}
                      </div>
                    </div>
                    <button
                      onClick={() => handleJoinStream(stream.id)}
                      disabled={!stream.isLive}
                      className={`px-4 py-2 rounded-lg text-sm font-semibold ${
                        stream.isLive
                          ? "bg-brand-400 text-white hover:bg-brand-300"
                          : "bg-gray-200 text-gray-500"
                      }`}
                    >
                      {stream.isLive ? "Join" : "Offline"}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-gray-300 p-4 h-64 flex flex-col">
              <h4 className="font-semibold mb-3">Chat ({messages.length})</h4>
              <div
                ref={buyerChatRef}
                className="flex-1 bg-gray-50 rounded-lg p-3 overflow-y-auto mb-3"
              >
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`mb-2 ${
                      msg.type === "bid"
                        ? "bg-blue-100 p-2 rounded border-l-4 border-brand-600"
                        : msg.type === "sale"
                        ? "bg-green-100 p-2 rounded border-l-4 border-brand-200"
                        : msg.type === "notification"
                        ? "bg-yellow-100 p-2 rounded border-l-4 border-yellow-500"
                        : ""
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`font-semibold text-sm ${
                          msg.type === "bid"
                            ? "text-blue-600"
                            : msg.type === "sale"
                            ? "text-green-600"
                            : msg.type === "notification"
                            ? "text-yellow-600"
                            : "text-gray-700"
                        }`}
                      >
                        {msg.user}
                      </span>
                      <span className="text-xs text-gray-400">{msg.time}</span>
                    </div>
                    <span className="text-sm block mt-1">{msg.text}</span>
                  </div>
                ))}
              </div>
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                  placeholder="Ask a question..."
                  className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm"
                />
                <button
                  onClick={handleSendMessage}
                  className="bg-brand-400 text-white p-2 rounded-lg"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Preview;
