import { type ClientSession } from "mongoose";
import FriendRequest from "@/models/FriendRequest.js";


export async function create(senderId: string, receiverId: string, session?: ClientSession) {
  const [firstId, secondId] = [senderId, receiverId].sort();

  const request = new FriendRequest({
    senderId,
    receiverId,
    pairKey: `${firstId}:${secondId}`,
  });

  return session
    ? request.save({ session })
    : request.save();
}


export async function findPendingRequest(senderId: string, receiverId: string) {
  return FriendRequest.findOne({
    senderId,
    receiverId,
    status: "pending",
  });
}

export function findById(requestId: string, session?: ClientSession) {
  const query = FriendRequest.findById(requestId);
  return session ? query.session(session) : query;
}

export async function findAllReceived(userId: string) {
  return FriendRequest.find({ receiverId: userId }).sort({ createdAt: -1 });
}

export async function findAllSent(userId: string) {
  return FriendRequest.find({ senderId: userId }).sort({ createdAt: -1 });
}

// export async function updateStatus(requestId: string, status: "accepted" | "rejected") {
//   return FriendRequest.findByIdAndUpdate(
//     requestId,
//     { status },
//     { returnDocument: "after", runValidators: true }
//   );
// }

// export async function deleteById(requestId: string) {
//   return FriendRequest.findByIdAndDelete(requestId);
// }


export async function acceptPendingRequest(requestId: string, receiverId: string, session?: ClientSession) {
  return FriendRequest.findOneAndUpdate(
    {
      _id: requestId,
      receiverId,
      status: "pending",
    },
    { status: "accepted" },
    {
      returnDocument: "after",
      runValidators: true,
      ...(session ? { session } : {}),
    }
  );
}


export async function rejectPendingRequest(requestId: string, receiverId: string) {
  return FriendRequest.findOneAndUpdate(
    {
      _id: requestId,
      receiverId,
      status: "pending",
    },
    { status: "rejected" },
    {
      returnDocument: "after",
      runValidators: true,
    }
  );
}


export async function deletePendingRequest(requestId: string,senderId: string) {
  return FriendRequest.findOneAndDelete({
    _id: requestId,
    senderId,
    status: "pending",
  });
}

export function deleteAllByUserId(userId: string, session?: ClientSession) {
  return FriendRequest.deleteMany(
    {
      $or: [
        { senderId: userId },
        { receiverId: userId },
      ],
    },
    session ? { session } : {}
  );
}