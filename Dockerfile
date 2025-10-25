
# Nginx
FROM nginx:stable-alpine3.21-perl

COPY nginx.conf /etc/nginx/conf.d/default.conf

WORKDIR /usr/share/nginx/html

COPY ./dist ./

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]