package com.techie_amit.mapper;

import com.techie_amit.config.CentralMapperConfig;
import com.techie_amit.dto.CommentDto;
import com.techie_amit.entity.Comment;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.factory.Mappers;

import java.util.List;

@Mapper(config = CentralMapperConfig.class)
public interface CommentMapper {
    
    CommentMapper INSTANCE = Mappers.getMapper(CommentMapper.class);
    
    @Mapping(target = "taskId", source = "taskId")
    @Mapping(target = "userId", source = "userId")
    CommentDto toDto(Comment comment);
    
    @Mapping(target = "id", ignore = true)
    @Mapping(target = "createdAt", ignore = true)
    @Mapping(target = "task", ignore = true)
    @Mapping(target = "user", ignore = true)
    Comment toEntity(CommentDto commentDto);
    
    List<CommentDto> toDtoList(List<Comment> comments);
    List<Comment> toEntityList(List<CommentDto> commentDtos);
}
