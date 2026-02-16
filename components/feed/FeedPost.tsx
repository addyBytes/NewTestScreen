import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";
import { useAppTheme } from "../../context/ThemeContext";

interface FeedPostProps {
  avatar: string;
  username: string;
  subText: string;
  title: string;
  content?: string;
  postImage?: string;
  repost?: {
    avatar: string;
    username: string;
    content: string;
    stats: string;
  };
  actions?: React.ReactNode;
  replyCount?: string;
  replyAvatars?: string[];
}

export function FeedPost({
  avatar,
  username,
  subText,
  title,
  content,
  postImage,
  repost,
  actions,
  replyCount,
  replyAvatars,
}: FeedPostProps) {
  const { theme } = useAppTheme();
  const isLight = theme === "light";
  const colors = {
    background: isLight ? "#fff" : "#0d0d0f",
    username: isLight ? "#0b0b0b" : "#fff",
    subText: isLight ? "#6b6b6b" : "#7a7a7a",
    title: isLight ? "#0b0b0b" : "#fff",
    content: isLight ? "#333" : "#cfcfcf",
    timeline: isLight ? "rgba(0,0,0,0.08)" : "rgba(255,255,255,0.18)",
    repostBg: isLight ? "#f6f7f8" : "#141417",
    repostBorder: isLight ? "#e6e6e6" : "#242428",
    repostUsername: isLight ? "#666" : "#aaa",
    repostContent: isLight ? "#222" : "#fff",
    repostStats: isLight ? "#7a7a7a" : "#c9bfbf",
    replyAvatarBorder: isLight ? "#fff" : "#0d0d0f",
    replyText: isLight ? "#333" : "#e6e6e6",
  };
  return (
    <View style={styles.container}>
      {/* LEFT TIMELINE */}
      <View style={styles.timelineWrapper}>
        <View style={styles.avatarWrapper}>
          <Image source={{ uri: avatar }} style={styles.avatar} />
        </View>
        <View
          style={[styles.timelineLine, { backgroundColor: colors.timeline }]}
        />
      </View>

      {/* RIGHT CONTENT */}
      <View style={styles.contentWrapper}>
        {/* HEADER */}
        <View>
          <Text style={[styles.username, { color: colors.username }]}>
            {username}
          </Text>
          <Text style={[styles.subText, { color: colors.subText }]}>
            {subText}
          </Text>
        </View>

        {/* TITLE */}
        <Text style={[styles.title, { color: colors.title }]}>{title}</Text>

        {/* TEXT CONTENT */}
        {content && (
          <Text style={[styles.content, { color: colors.content }]}>
            {content}
          </Text>
        )}

        {/* REPOST CARD */}
        {repost && (
          <View
            style={[
              styles.repostCard,
              {
                backgroundColor: colors.repostBg,
                borderColor: colors.repostBorder,
              },
            ]}
          >
            <View style={styles.repostHeader}>
              <Image
                source={{ uri: repost.avatar }}
                style={styles.smallAvatar}
              />
              <Text
                style={[
                  styles.repostUsername,
                  { color: colors.repostUsername },
                ]}
              >
                {repost.username}
              </Text>
            </View>

            <Text
              style={[styles.repostContent, { color: colors.repostContent }]}
            >
              {repost.content}
            </Text>

            <Text style={[styles.repostStats, { color: colors.repostStats }]}>
              {repost.stats}
            </Text>
          </View>
        )}

        {/* IMAGE */}
        {postImage && (
          <Image source={{ uri: postImage }} style={styles.postImage} />
        )}

        {/* ACTIONS */}
        {actions}

        {/* REPLIES ROW */}
        {(replyAvatars || replyCount) && (
          <View style={styles.replyRow}>
            {replyAvatars && (
              <View style={styles.replyAvatars}>
                {replyAvatars.slice(0, 3).map((uri, index) => (
                  <Image
                    key={index}
                    source={{ uri }}
                    style={[
                      styles.replyAvatar,
                      {
                        marginLeft: index === 0 ? 0 : -10,
                        borderColor: colors.replyAvatarBorder,
                      },
                    ]}
                  />
                ))}
              </View>
            )}

            {replyCount && (
              <Text style={[styles.replyText, { color: colors.replyText }]}>
                {replyCount}
              </Text>
            )}
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    marginBottom: 28,
  },

  /* LEFT SIDE */
  timelineWrapper: {
    width: 48,
    alignItems: "center",
  },

  avatarWrapper: {
    width: 38,
    height: 38,
    borderRadius: 19,
    overflow: "hidden",
    marginTop: 2,
  },

  avatar: {
    width: "100%",
    height: "100%",
  },

  timelineLine: {
    width: 2,
    flex: 1,
    marginTop: 6,
    backgroundColor: "rgba(255,255,255,0.18)",
    borderRadius: 2,
  },

  /* RIGHT SIDE */
  contentWrapper: {
    flex: 1,
    paddingRight: 6,
  },

  username: {
    color: "#fff",
    fontSize: 13,
    fontWeight: "600",
  },

  subText: {
    color: "#7a7a7a",
    fontSize: 12,
    marginTop: 2,
  },

  title: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    marginTop: 10,
  },

  content: {
    color: "#cfcfcf",
    fontSize: 14,
    lineHeight: 20,
    marginTop: 6,
  },

  /* REPOST */
  repostCard: {
    marginTop: 12,
    backgroundColor: "#141417",
    borderRadius: 14,
    padding: 12,
    borderWidth: 1,
    borderColor: "#242428",
  },

  repostHeader: {
    flexDirection: "row",
    alignItems: "center",
  },

  smallAvatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
    marginRight: 8,
  },

  repostUsername: {
    color: "#aaa",
    fontSize: 12,
  },

  repostContent: {
    color: "#fff",
    marginTop: 8,
    fontSize: 14,
  },

  repostStats: {
    color: "#c9bfbf",
    marginTop: 6,
    fontSize: 12,
  },

  postImage: {
    width: "100%",
    height: 200,
    borderRadius: 16,
    marginTop: 12,
  },

  /* REPLIES */
  replyRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
  },

  replyAvatars: {
    flexDirection: "row",
    marginRight: 8,
  },

  replyAvatar: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: "#0d0d0f",
  },

  replyText: {
    color: "#e6e6e6",
    fontSize: 12,
  },
});
