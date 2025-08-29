import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { IoMdArrowRoundBack } from "react-icons/io";
import {
  FiUser,
  FiMail,
  FiPhone,
  FiMapPin,
  FiShield,
  FiEdit3,
  FiSave,
  FiX,
} from "react-icons/fi";
import { MdOutlineAccountCircle } from "react-icons/md";
import { showToast } from "../../helper/HelperFunction/helperFunction";
import type { RootState } from "../../store";

const Profile: React.FC = () => {
  const navigate = useNavigate();

  const loggedInUser = useSelector(
    (state: RootState) => state.registerLoginUserDetails.user
  );

  const [isEditing, setIsEditing] = useState(false);
  // const [editForm, setEditForm] = useState({
  //   name: "",
  //   email: "",
  //   mobileNumber: "",
  //   address: "",
  // });

  useEffect(() => {
    const fetchUserDetails = async () => {
      if (loggedInUser?.id) {
        try {
        } catch (error: any) {
          showToast(`Error fetching user details: ${error.message}`, "error");
        } finally {
        }
      }
    };

    fetchUserDetails();
  }, [loggedInUser?.id]);

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F9F7F7] via-[#DBE2EF] to-[#F9F7F7] pt-4 pl-3 pb-8">
      <div className="mx-auto pr-6">
        <div className="mb-8">
          <div className="flex items-center space-x-4 mb-6">
            <button
              onClick={() => navigate("/home")}
              className="p-3 rounded-xl bg-white text-gray-600 hover:bg-gray-50 hover:text-gray-800 shadow-md hover:shadow-lg transition-all duration-200 hover:scale-105"
              aria-label="Back"
            >
              <IoMdArrowRoundBack className="w-6 h-6" />
            </button>
            <div>
              <h1 className="text-3xl font-bold text-[#112D4E]">My Profile</h1>
              <p className="text-[#3F72AF] text-lg">
                Manage your account information
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Card */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8">
              <div className="text-center">
                <div className="w-24 h-24 rounded-full mx-auto mb-6 flex items-center justify-center bg-blue-100 text-blue-600">
                  <MdOutlineAccountCircle className="w-16 h-16" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2"></h2>
                <div className="px-3 py-1 rounded-full text-sm font-medium inline-block mb-4 bg-gray-100 text-gray-600"></div>
                <p className="text-sm text-gray-600"></p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                  <div className="p-3 rounded-xl bg-blue-100 text-blue-600">
                    <FiUser className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900">
                    Personal Information
                  </h3>
                </div>
                {!isEditing ? (
                  <button
                    onClick={handleEdit}
                    className="px-4 py-2 rounded-xl bg-[#3F72AF] text-white hover:bg-[#112D4E] hover:shadow-lg font-medium transition-all duration-200 flex items-center space-x-2 hover:scale-105"
                  >
                    <FiEdit3 className="w-4 h-4" />
                    <span>Edit Profile</span>
                  </button>
                ) : (
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={handleCancel}
                      className="px-4 py-2 rounded-xl bg-gray-200 text-gray-700 hover:bg-gray-300 hover:text-gray-800 font-medium transition-all duration-200 flex items-center space-x-2 hover:scale-105"
                    >
                      <FiX className="w-4 h-4" />
                      <span>Cancel</span>
                    </button>
                    <button className="px-4 py-2 rounded-xl bg-green-600 text-white hover:bg-green-700 hover:shadow-lg font-medium transition-all duration-200 flex items-center space-x-2 hover:scale-105">
                      <FiSave className="w-4 h-4" />
                      <span>Save</span>
                    </button>
                  </div>
                )}
              </div>

              <div className="space-y-6">
                <div className="flex items-center space-x-4 p-4 rounded-lg border border-gray-200 bg-gray-50">
                  <div className="p-2 rounded-lg bg-gray-200 text-gray-600">
                    <FiShield className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <label className="block text-sm font-medium text-gray-600">
                      Username
                    </label>
                    <p className="font-medium text-gray-900"></p>
                  </div>
                </div>

                <div className="flex items-center space-x-4 p-4 rounded-lg border border-gray-200 bg-gray-50">
                  <div className="p-2 rounded-lg bg-gray-200 text-gray-600">
                    <FiUser className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <label className="block text-sm font-medium text-gray-600">
                      Full Name
                    </label>
                    {isEditing ? (
                      <input
                        type="text"
                        value={1}
                        className="w-full mt-1 px-3 py-2 rounded-lg border-2 border-gray-300 focus:border-[#3F72AF] focus:ring-4 focus:ring-[#3F72AF]/20 outline-none transition-all duration-200 bg-white text-gray-900 placeholder-gray-500"
                        placeholder="Enter your full name"
                      />
                    ) : (
                      <p className="font-medium text-gray-900"></p>
                    )}
                  </div>
                </div>

                <div className="flex items-center space-x-4 p-4 rounded-lg border border-gray-200 bg-gray-50">
                  <div className="p-2 rounded-lg bg-gray-200 text-gray-600">
                    <FiMail className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <label className="block text-sm font-medium text-gray-600">
                      Email Address
                    </label>
                    {isEditing ? (
                      <input
                        type="email"
                        value={1}
                        className="w-full mt-1 px-3 py-2 rounded-lg border-2 border-gray-300 focus:border-[#3F72AF] focus:ring-4 focus:ring-[#3F72AF]/20 outline-none transition-all duration-200 bg-white text-gray-900 placeholder-gray-500"
                        placeholder="Enter your email"
                      />
                    ) : (
                      <p className="font-medium text-gray-900"></p>
                    )}
                  </div>
                </div>

                <div className="flex items-center space-x-4 p-4 rounded-lg border border-gray-200 bg-gray-50">
                  <div className="p-2 rounded-lg bg-gray-200 text-gray-600">
                    <FiPhone className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <label className="block text-sm font-medium text-gray-600">
                      Mobile Number
                    </label>
                    {isEditing ? (
                      <input
                        type="tel"
                        value={1}
                        className="w-full mt-1 px-3 py-2 rounded-lg border-2 border-gray-300 focus:border-[#3F72AF] focus:ring-4 focus:ring-[#3F72AF]/20 outline-none transition-all duration-200 bg-white text-gray-900 placeholder-gray-500"
                        placeholder="Enter your mobile number"
                      />
                    ) : (
                      <p className="font-medium text-gray-900"></p>
                    )}
                  </div>
                </div>

                <div className="flex items-start space-x-4 p-4 rounded-lg border border-gray-200 bg-gray-50">
                  <div className="p-2 rounded-lg bg-gray-200 text-gray-600">
                    <FiMapPin className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <label className="block text-sm font-medium text-gray-600">
                      Address
                    </label>
                    {isEditing ? (
                      <textarea
                        value={1}
                        rows={3}
                        className="w-full mt-1 px-3 py-2 rounded-lg border-2 border-gray-300 focus:border-[#3F72AF] focus:ring-4 focus:ring-[#3F72AF]/20 outline-none transition-all duration-200 resize-none bg-white text-gray-900 placeholder-gray-500"
                        placeholder="Enter your address"
                      />
                    ) : (
                      <p className="font-medium text-gray-900"></p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
