import React from "react";
import { SafeAreaView, StatusBar, ScrollView, View } from "react-native";
import { FeedHeader } from "../../components/feed/FeedHeader";
import { FeedPost } from "../../components/feed/FeedPost";
import { FeedActions } from "../../components/feed/FeedActions";
import { useAppTheme } from "../../context/ThemeContext";

export default function HomeFeed() {
  const { theme } = useAppTheme();
  const isLight = theme === "light";

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: isLight ? "#f6f7f8" : "#0d0d0f" }}
    >
      <StatusBar barStyle={isLight ? "dark-content" : "light-content"} />
      <FeedHeader />
      <ScrollView
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 160 }}
        showsVerticalScrollIndicator={false}
      >
        <FeedPost
          avatar="https://i.pravatar.cc/100?img=12"
          username="c/buildinpublic • Nikhila Shah • 7h"
          subText="New Info Space"
          title="Fintech CTO Validation Session"
          content="We have Demo Day in 2 weeks and our pitch deck needs work. Looking for founders/investors who can provide."
          repost={{
            avatar: "https://i.pravatar.cc/100?img=32",
            username: "c/buildinpublic • Akash Agarwal • 7h",
            content: "Our team just closed a $2M seed round! 🎉",
            stats: "26 replies • 112 likes",
          }}
          actions={<FeedActions />}
          replyCount="26 replies"
          replyAvatars={[
            "https://i.pravatar.cc/40?img=2",
            "https://i.pravatar.cc/40?img=3",
            "https://i.pravatar.cc/40?img=4",
          ]}
        />

        <FeedPost
          avatar="https://i.pravatar.cc/100?img=45"
          username="c/buildinpublic • Nikhila Shah • 7h"
          subText="New Info Space"
          title="Just finished setting up my new home office! What do you think?"
          postImage="https://images.unsplash.com/photo-1519125323398-675f0ddb6308"
          actions={<FeedActions />}
          replyAvatars={[
            "https://i.pravatar.cc/40?img=6",
            "https://i.pravatar.cc/40?img=7",
          ]}
          replyCount="12 replies"
        />

        <FeedPost
          avatar="https://i.pravatar.cc/100?img=21"
          username="c/buildinpublic • Alex Kim • 2h"
          subText="New Info Space"
          title="Launching our new app today!"
          content="Excited to share what we've built. Feedback welcome!"
          postImage="https://images.unsplash.com/photo-1519125323398-675f0ddb6308"
          actions={<FeedActions />}
          replyAvatars={["https://i.pravatar.cc/40?img=8"]}
        />

        <FeedPost
          avatar="https://i.pravatar.cc/100?img=55"
          username="c/buildinpublic • Priya Singh • 1h"
          subText="New Info Space"
          title="Remote work tips?"
          content="Share your best advice for staying productive at home!"
          actions={<FeedActions />}
          replyCount="3 replies"
        />

        <FeedPost
          avatar="https://i.pravatar.cc/100?img=67"
          username="c/buildinpublic • John Doe • 30m"
          subText="New Info Space"
          title="Coffee break ☕"
          content="How do you recharge during the day?"
          actions={<FeedActions />}
        />

        {/* Additional image posts */}
        <FeedPost
          avatar="https://i.pravatar.cc/100?img=14"
          username="c/buildinpublic • Maya Patel • 12m"
          subText="Design Space"
          title="New desk setup — cozy and minimal"
          content="Swapped to a standing desk and added a new lamp. Loving the focus boost."
          postImage="https://images.unsplash.com/photo-1524758631624-e2822e304c36"
          actions={<FeedActions />}
          replyAvatars={[
            "https://i.pravatar.cc/40?img=10",
            "https://i.pravatar.cc/40?img=11",
            "https://i.pravatar.cc/40?img=12",
          ]}
          replyCount="8 replies"
        />

        <FeedPost
          avatar="https://i.pravatar.cc/100?img=19"
          username="c/buildinpublic • Diego Ramos • 5m"
          subText="Product Space"
          title="Prototype screenshot — feedback welcome"
          postImage="https://images.unsplash.com/photo-1498050108023-c5249f4df085"
          actions={<FeedActions />}
          replyAvatars={[
            "https://i.pravatar.cc/40?img=13",
            "https://i.pravatar.cc/40?img=14",
          ]}
        />

        <FeedPost
          avatar="https://i.pravatar.cc/100?img=29"
          username="c/buildinpublic • Laila Noor • 2m"
          subText="Photography"
          title="Morning light experiment"
          content="Shot this by the window — the lighting was unreal today."
          postImage="https://images.unsplash.com/photo-1503602642458-232111445657"
          actions={<FeedActions />}
          replyCount="2 replies"
        />

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}
