<template>
    <div class="sample-component">
        <div class="loading" id="loading" v-if="loading">
            <div style="display: flex; align-items: center; justify-content: center; height: inherit;">
                <div class="loader"></div>
            </div>
        </div>
        <!-- <div class="list-topic">
            <div @click="filterTopic(item)" v-for="(item, index) in listTopic" :key="index">{{item}}</div>
        </div> -->
        <div class="list-topic">
            <!-- Hiển thị topic cha -->
            <div v-for="(topic, index) in listTopic" :key="index" class="wrap-topic">
                <div @click="filterTopic(topic.value)" class="topic-parent">
                    {{ topic.label }}
                </div>

                <!-- Nếu có children, hiển thị chúng -->
                <div v-if="topic.children && topic.children.length" class="list-sub-topic">
                    <div v-for="(subTopic, subIndex) in topic.children" :key="subIndex"
                        @click="filterTopic(subTopic.value)" class="topic-child">
                        {{ subTopic.label }}
                    </div>
                </div>
            </div>
        </div>

        <!-- search -->
        <form class="form-search" @submit.prevent="handleSearch">
            <input type="text" v-model="paramVideo.searchInput" placeholder="Tìm kiếm...">
            <i class="fa-solid fa-magnifying-glass" @click="handleSearch"></i>
        </form>

        <div class="wrap-video" v-for="video in dataTable.videoList" :key="video.id">
            <div class="content-left">
                <h2>{{ video.title }}</h2>
                <p class="description-video" v-if="video.description" v-html="decodeHTML(video.description)"></p>
                <div class="wrap-hashtag">
                    <time class="created-video"><i class="fa-solid fa-clock"></i>{{ video.created_at }}</time>
                    <div v-if="video.hashtag" class="list-hashtag">
                        <span v-for="(item, index) in video.hashtag.split(',')" :key="index"
                            @click="filterHash(item.trim())">
                            <template v-if="index > 0">,</template>
                            #{{ item.trim() }}
                        </span>
                    </div>
                </div>
                <div style="position: relative;">
                    <div class="detail-video">
                        <div class="wrap-content-video">
                            <!-- video youtube -->
                            <div v-if="video.typeVideo == 'Youtube'">
                                <iframe width="100%" style="height: calc(100vh - 200px); width: 100%;"
                                    :src="`${video.url}${video?.isPlaying ? '&autoplay=1' : ''}`" frameborder="0"
                                    allow="autoplay; encrypted-media" allowfullscreen></iframe>
                                <div style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; z-index: 1; cursor: pointer;"
                                    v-if="!video?.isPlaying" @click="playVideoIframe(video)">
                                </div>
                            </div>

                            <!-- video tiktok -->

                            <div v-if="video.typeVideo == 'Tiktok'">
                                <iframe width="100%" style="height: calc(100vh - 200px); width: 100%;"
                                    :src="`https://www.tiktok.com/player/v1/${video.url}${video?.isPlaying ? '?autoplay=1' : ''}`"
                                    frameborder="0"
                                    allow="accelerometer; autoplay; clipboard-write; gyroscope; picture-in-picture;"
                                    referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

                                <div style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; z-index: 1; cursor: pointer;"
                                    v-if="!video?.isPlaying" @click="playVideoIframe(video)">
                                </div>
                            </div>


                            <!-- video server -->
                            <video width="100%" style="height: calc(100vh - 200px)" controls
                                v-if="video.typeVideo == 'Server'" @play="handlePlay(video, $event)">
                                <source :src="`${video.url}`" type="video/mp4">
                                Your browser does not support the video tag.
                            </video>
                        </div>
                        <div class="comment-video" v-if="video.flagComment">
                            <div class="wrap-comment">
                                <button @click="closeComment(video)" class="btn-close-comment"><i
                                        class="fa-solid fa-xmark"></i></button>
                                <h4>Bình luận:
                                    <span>{{ video.comments?.length > 0 ? video.comments?.length : 0 }}</span>
                                </h4>
                                <div class="list-comment" v-if="video.comments?.length > 0">
                                    <div class="comment" v-for="(comment, index) in video.comments" :key="index">
                                        <div class="infor">
                                            <div class="username">{{ comment.username }}</div>
                                            <div class="created_at">{{ formatDate(comment.created_at) }}</div>
                                        </div>
                                        <div class="message">{{ comment.message }}</div>
                                    </div>
                                </div>
                                <p v-else>No comments found.</p>
                                <form @submit.prevent="handleSubmit(video, 'comment')" id="commentForm">
                                    <textarea v-model="video.myComment" placeholder="Your comment" rows="1"
                                        required></textarea><br>
                                    <button type="submit">SEND</button>
                                </form>
                            </div>
                        </div>
                    </div>

                    <div class="wrap-btn-cmt" v-if="!video.flagComment">
                        <div class="block-btn">
                            <button class="btn-cmt"><i class="fa-regular fa-eye"></i></button>
                            <span class="text-label">{{ video?.total_views || 0 }} lượt xem</span>
                        </div>
                        <div class="block-btn">
                            <button @click="fetchCommentByID(video)" class="btn-cmt"><i
                                    class="fa-solid fa-comment-medical"></i></button>
                            <span class="text-label">{{ video?.total_comments || 0 }} bình luận</span>
                        </div>
                        <div class="block-btn" v-if="video.linkShare">
                            <button @click="copyLink(video)" class="btn-cmt"><i class="fa-solid fa-share"></i></button>
                            <span class="text-label">Copy link</span>
                            <div v-if="video.isCopied" class="copied">Đã copy</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <p v-if="dataTable.videoList.length <= 0" style="text-align: center; font-size: 25px; font-weight: bold">Chưa có video!
        </p>
        <a v-if="idVideoUrl" class="load-more-video"
            href="https://bitrix.esuhai.org/page-custom/module-video/list-video">Xem
            thêm video</a>
        <!--Phân trang -->
        <div v-if="totalPages > 1" class="pagination">
            <button @click="changePage(page)" v-for="page in totalPages" :key="page"
                :class="{ 'active': page === currentPage }">
                {{ page }}
            </button>
        </div>
    </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted, nextTick } from 'vue'
import axios from 'axios'
import VideoResource from '../api/Video';
const videoResource = new VideoResource();

const dataTable = reactive({
  currentPath: 'video',
  isEdit: false,
  idName: 'id',
  updatedAt: '',
  searchQuery: '',
  menuStart: false,
  menuEnd: false,
  videoList: [],
  filters: {
    start_date: null,
    end_date: null,
  },
  entity: {},
  errors: {},
  loading: false,
});

// Data
const videos = ref([])
const videoElements = ref([])
const loading = ref(false)

const listTopic = [
    { value: 'Tất cả', label: 'Tất cả' },
    {
        value: 'Coaching MS', label: 'Coaching MS',
        children: [
            { value: 'Chương trình tham gia', label: 'Chương trình tham gia' },
            { value: 'Chi phí tham gia', label: 'Chi phí tham gia' },
            { value: 'Điều kiện tham gia', label: 'Điều kiện tham gia' },
            { value: 'Lương & Chế độ phúc lợi', label: 'Lương & Chế độ phúc lợi' },
            { value: 'Định hướng tương lai', label: 'Định hướng tương lai' },
            { value: 'Định hướng nghề nghiệp', label: 'Định hướng nghề nghiệp' },
            { value: 'Đào tạo Tiếng Nhật', label: 'Đào tạo Tiếng Nhật' },
            { value: 'Hỗ trợ từ Esuhai', label: 'Hỗ trợ từ Esuhai' }
        ]
    },
    {
        value: 'Cẩm nang Tư vấn', label: 'Cẩm nang Tư vấn',
        children: [
            { value: 'Chương trình tham gia', label: 'Chương trình tham gia' },
            { value: 'Chi phí tham gia', label: 'Chi phí tham gia' },
            { value: 'Điều kiện tham gia', label: 'Điều kiện tham gia' },
            { value: 'Ngành nghề làm việc', label: 'Ngành nghề làm việc' },
            { value: 'Lương & Chế độ phúc lợi', label: 'Lương & Chế độ phúc lợi' },
            { value: 'Đào tạo từ Esuhai', label: 'Đào tạo từ Esuhai' },
            { value: 'Hỗ trợ từ Esuhai', label: 'Hỗ trợ từ Esuhai' },
            { value: 'Định hướng tương lai', label: 'Định hướng tương lai' }
        ]
    },
    { value: 'Chia sẻ Nhân viên', label: 'Chia sẻ Nhân viên' },
    { value: 'Thầy Sơn - CareerCoach', label: 'Thầy Sơn - CareerCoach' },
    { value: 'Tôi vẽ tương lai', label: 'Tôi vẽ tương lai' }
]

const paramVideo = reactive({
    id: null,
    hashtag: '',
    topic: '',
    searchInput: ''
})

const currentPage = ref(1)
const itemsPerPage = ref(10)
const totalVideos = ref(0)

const totalPages = computed(() =>
    Math.ceil(totalVideos.value / itemsPerPage.value)
)

function copyLink(video) {
    if (video?.linkShare) {
        navigator.clipboard.writeText(video.linkShare).then(() => {
            video.isCopied = true
            setTimeout(() => (video.isCopied = false), 1500)
        })
    }
}

const fetchVideos = () => {
    loading.value = true;
    videoResource
        .list({
            page: currentPage.value,
            limit: itemsPerPage.value,
            ...paramVideo
        })
        .then(({ data }) => {
            dataTable.videoList = data.data;
            totalVideos.value = data.total;
            console.log(data);
            nextTick(() => {
                videoElements.value = Array.from(document.querySelectorAll('video'));
            });
        })
        .catch((err) => {
            console.error("Lỗi fetchVideos:", err);
        })
        .finally(() => {
            loading.value = false;
        });
};


function closeComment(video) {
    video.flagComment = false
}



function handlePlay(video, event) {
    videoElements.value.forEach((vid) => {
        if (vid !== event.target) vid.pause()
    })
    handleSubmit(video, 'view')
}

function formatDate(dateString) {
    return dateFns.format(new Date(dateString), 'dd MMM HH:mm')
}

function decodeHTML(html) {
    const txt = document.createElement('textarea')
    txt.innerHTML = html
    return txt.value
}

function playVideoIframe(video) {
    handleSubmit(video, 'view')
    video.isPlaying = !video.isPlaying
}
onMounted(() => {
    // fetchVideos()
})

function changePage(page) {
    currentPage.value = page
    fetchVideos()
}

</script>


<style scoped></style>
